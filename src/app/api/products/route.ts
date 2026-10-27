import { NextResponse } from "next/server";
import {
  getAllActiveProducts,
  getProductsByCategory,
  PRODUCT_TABS,
  type ProductCategoryKey,
} from "@/lib/products";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function isCategory(value: string): value is ProductCategoryKey {
  return PRODUCT_TABS.some((tab) => tab.key === value);
}

/** Public product catalog for the categories offered by this store. */
export async function GET(request: Request) {
  const category = new URL(request.url).searchParams.get("category");
  const products =
    category && isCategory(category)
      ? await getProductsByCategory(category)
      : await getAllActiveProducts();
  return NextResponse.json(
    { products },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0" } },
  );
}
