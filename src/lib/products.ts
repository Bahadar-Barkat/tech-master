import { unstable_noStore as noStore } from "next/cache";
import type { ProductCategory } from "@prisma/client";
import { hasDatabase, prisma, productSelect } from "@/lib/db";
import {
  accessoryGallery,
  laptopGallery,
  pcGallery,
  sparePartsGallery,
  televisionSizes,
  type GalleryItem,
} from "@/lib/site";

export type ProductCategoryKey =
  | "LAPTOPS"
  | "COMPUTERS"
  | "ACCESSORIES"
  | "SPARE_PARTS"
  | "DISPLAYS";

export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: ProductCategoryKey;
  quantity: number;
  price: number;
  sortOrder: number;
};

const categoryData: Record<ProductCategoryKey, { label: string; href: string; items: GalleryItem[] }> = {
  LAPTOPS: { label: "Laptops", href: "/laptops", items: laptopGallery },
  COMPUTERS: { label: "Computers", href: "/computers", items: pcGallery },
  ACCESSORIES: { label: "Accessories", href: "/accessories", items: accessoryGallery },
  SPARE_PARTS: { label: "Spare Parts", href: "/spare-parts", items: sparePartsGallery },
  DISPLAYS: { label: "LED TVs", href: "/displays", items: televisionSizes },
};

export const PRODUCT_TABS: Array<{ key: ProductCategoryKey; label: string; href: string }> = (
  Object.keys(categoryData) as ProductCategoryKey[]
).map((key) => ({ key, label: categoryData[key].label, href: categoryData[key].href }));

export function formatPkr(price: number) {
  if (!Number.isFinite(price) || price <= 0) return "";
  return `Rs ${Math.floor(price).toLocaleString("en-PK")}`;
}

function staticProducts(category: ProductCategoryKey): StoreProduct[] {
  return categoryData[category].items.map((item, index) => ({
    id: `static-${category}-${index}`,
    name: item.name,
    description: item.description ?? "",
    image: item.image,
    category,
    quantity: item.quantity && item.quantity > 0 ? item.quantity : 0,
    price: item.price && item.price > 0 ? item.price : 0,
    sortOrder: index + 1,
  }));
}

export function getStaticProducts(): StoreProduct[] {
  return PRODUCT_TABS.flatMap(({ key }) => staticProducts(key));
}

function mergeProducts(
  category: ProductCategoryKey,
  databaseProducts: StoreProduct[],
  allDatabaseProducts = databaseProducts,
) {
  const knownImages = new Set(allDatabaseProducts.map((product) => product.image));
  const knownNames = new Set(
    allDatabaseProducts.map((product) => product.name.trim().toLowerCase()),
  );
  const remainingStatic = staticProducts(category).filter(
    (product) =>
      !knownImages.has(product.image) &&
      !knownNames.has(product.name.trim().toLowerCase()),
  );
  return [
    ...databaseProducts,
    ...remainingStatic.map((product, index) => ({
      ...product,
      sortOrder: databaseProducts.length + index + 1,
    })),
  ];
}

export async function getProductsByCategory(
  category: ProductCategoryKey,
): Promise<StoreProduct[]> {
  noStore();
  if (!hasDatabase()) return staticProducts(category);

  try {
    const rows = await prisma.product.findMany({
      where: { category: category as ProductCategory },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: productSelect,
    });

    const activeProducts = rows
      .filter((row) => row.active)
      .map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description,
        image: row.image,
        category,
        quantity: row.quantity,
        price: row.price,
        sortOrder: row.sortOrder,
      }));

    // Only active rows suppress static fallbacks (hidden products must not tombstone catalog)
    return mergeProducts(category, activeProducts, activeProducts);
  } catch (error) {
    console.error(`[products] Failed to load ${category}`, error);
    return staticProducts(category);
  }
}

export async function getAllActiveProducts(): Promise<StoreProduct[]> {
  const categories: ProductCategoryKey[] = [
    "LAPTOPS",
    "COMPUTERS",
    "ACCESSORIES",
    "SPARE_PARTS",
    "DISPLAYS",
  ];
  const productGroups = await Promise.all(categories.map(getProductsByCategory));
  return productGroups.flat();
}

export async function getProductById(id: string): Promise<StoreProduct | null> {
  noStore();
  const decoded = decodeURIComponent(id);
  const products = await getAllActiveProducts();
  return products.find((product) => product.id === decoded) ?? null;
}

export function productHref(id: string) {
  return `/product/${encodeURIComponent(id)}`;
}

export function toGalleryItems(products: StoreProduct[]) {
  return products.map((product) => ({
    id: product.id,
    name: product.name,
    image: product.image,
    description: product.description,
    quantity: product.quantity,
    price: product.price,
    href: productHref(product.id),
  }));
}

export function categoryHref(category: ProductCategoryKey) {
  return categoryData[category].href;
}

export function categoryLabel(category: ProductCategoryKey) {
  return categoryData[category].label;
}
