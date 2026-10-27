import { NextResponse } from "next/server";
import type { ProductCategory } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { hasDatabase, prisma, productSelect } from "@/lib/db";
import { getStaticProducts, type ProductCategoryKey } from "@/lib/products";
import { revalidateStorefront } from "@/lib/revalidate";

const CATEGORIES: ProductCategoryKey[] = [
  "LAPTOPS",
  "COMPUTERS",
  "ACCESSORIES",
  "SPARE_PARTS",
  "DISPLAYS",
];

function isCategory(value: string): value is ProductCategoryKey {
  return CATEGORIES.includes(value as ProductCategoryKey);
}

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function GET(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const where =
    category && isCategory(category)
      ? { category: category as ProductCategory }
      : undefined;

  const products = await prisma.product.findMany({
    where,
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: productSelect,
  });

  const staticProducts = getStaticProducts().filter((item) => {
    if (category && item.category !== category) return false;
    return !products.some(
      (product) =>
        product.category === item.category &&
        (product.image === item.image || product.name.trim().toLowerCase() === item.name.toLowerCase()),
    );
  });

  return NextResponse.json({
    products: [
      ...products,
      ...staticProducts.map((product) => ({ ...product, active: true })),
    ].sort(
      (a, b) =>
        a.category.localeCompare(b.category) ||
        a.sortOrder - b.sortOrder ||
        a.id.localeCompare(b.id),
    ),
  });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim();
  const description = String(body.description || "").trim();
  const image = String(body.image || "").trim();
  const category = String(body.category || "");
  const quantity = Number(body.quantity ?? 0);
  const price = Number(body.price ?? 0);
  const sortOrder = Number(body.sortOrder ?? 0);

  if (!name || !image || !isCategory(category)) {
    return NextResponse.json(
      { error: "Name, image and valid category are required." },
      { status: 400 },
    );
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
      image,
      category: category as ProductCategory,
      quantity: Number.isFinite(quantity) && quantity >= 0 ? Math.floor(quantity) : 0,
      price: Number.isFinite(price) && price >= 0 ? Math.floor(price) : 0,
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
      active: true,
    },
    select: productSelect,
  });

  revalidateStorefront();
  return NextResponse.json({ product }, { status: 201 });
}
