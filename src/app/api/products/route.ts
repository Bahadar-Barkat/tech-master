import { NextResponse } from "next/server";
import type { ProductCategory } from "@prisma/client";
import { hasDatabase, prisma, productSelect } from "@/lib/db";
import type { ProductCategoryKey } from "@/lib/products";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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

/** Public live catalog — same DB source as admin (active products only). */
export async function GET(request: Request) {
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: "Database not connected", products: [] },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  try {
    const products = await prisma.product.findMany({
      where: {
        active: true,
        ...(category && isCategory(category)
          ? { category: category as ProductCategory }
          : {}),
      },
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { id: "asc" }],
      select: productSelect,
    });

    return NextResponse.json(
      { products },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error("[api/products] Failed to load products", error);
    return NextResponse.json(
      { error: "Failed to load products", products: [] },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
