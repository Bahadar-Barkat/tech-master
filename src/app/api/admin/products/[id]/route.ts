import { NextResponse } from "next/server";
import type { ProductCategory } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { hasDatabase, prisma, productSelect } from "@/lib/db";
import type { ProductCategoryKey } from "@/lib/products";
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

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const { id } = await params;
  const body = await request.json();
  const data: {
    name?: string;
    description?: string;
    image?: string;
    category?: ProductCategory;
    quantity?: number;
    price?: number;
    sortOrder?: number;
    active?: boolean;
  } = {};

  if (body.name !== undefined) data.name = String(body.name).trim();
  if (body.description !== undefined) data.description = String(body.description).trim();
  if (body.image !== undefined) data.image = String(body.image).trim();
  if (body.quantity !== undefined) {
    const q = Number(body.quantity);
    data.quantity = Number.isFinite(q) && q >= 0 ? Math.floor(q) : 0;
  }
  if (body.price !== undefined) {
    const p = Number(body.price);
    data.price = Number.isFinite(p) && p >= 0 ? Math.floor(p) : 0;
  }
  if (body.sortOrder !== undefined) data.sortOrder = Number(body.sortOrder) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);
  if (body.category !== undefined) {
    const category = String(body.category);
    if (!isCategory(category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }
    data.category = category as ProductCategory;
  }

  if (data.name !== undefined && !data.name) {
    return NextResponse.json({ error: "Name cannot be empty." }, { status: 400 });
  }
  if (data.image !== undefined && !data.image) {
    return NextResponse.json({ error: "Image cannot be empty." }, { status: 400 });
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data,
      select: productSelect,
    });
    revalidateStorefront();
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const { id } = await params;
  try {
    await prisma.product.update({
      where: { id },
      data: { active: false },
    });
    revalidateStorefront();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
}
