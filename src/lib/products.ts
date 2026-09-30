import type { ProductCategory } from "@prisma/client";
import { unstable_noStore as noStore } from "next/cache";
import {
  accessoryGallery,
  laptopGallery,
  pcGallery,
  sparePartsGallery,
} from "@/lib/site";
import { hasDatabase, prisma, productSelect } from "@/lib/db";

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

export function formatPkr(price: number) {
  if (!Number.isFinite(price) || price <= 0) return "";
  return `Rs ${Math.floor(price).toLocaleString("en-PK")}`;
}

export const PRODUCT_TABS: Array<{ key: ProductCategoryKey; label: string; href: string }> = [
  { key: "LAPTOPS", label: "Laptops", href: "/laptops" },
  { key: "COMPUTERS", label: "Computers", href: "/computers" },
  { key: "ACCESSORIES", label: "Accessories", href: "/accessories" },
  { key: "SPARE_PARTS", label: "Spare Parts", href: "/shop#spare-parts" },
  { key: "DISPLAYS", label: "Displays", href: "/displays" },
];

const staticDisplays: StoreProduct[] = [
  {
    id: "static-display-32",
    name: '32" LED / LCD',
    description: "A practical smaller screen for bedrooms, shops and everyday viewing.",
    image: "/images/display-32.jpg",
    category: "DISPLAYS",
    quantity: 0,
    price: 0,
    sortOrder: 1,
  },
  {
    id: "static-display-42",
    name: '42" LED / LCD',
    description: "A balanced mid-size display for living rooms and offices.",
    image: "/images/display-42.jpg",
    category: "DISPLAYS",
    quantity: 0,
    price: 0,
    sortOrder: 2,
  },
  {
    id: "static-display-50",
    name: '50" LED / LCD',
    description: "A larger screen option for bigger rooms — ask for current stock.",
    image: "/images/display-50.jpg",
    category: "DISPLAYS",
    quantity: 0,
    price: 0,
    sortOrder: 3,
  },
];

function staticByCategory(category: ProductCategoryKey): StoreProduct[] {
  const map: Record<ProductCategoryKey, Array<{ name: string; image: string }>> = {
    LAPTOPS: [...laptopGallery],
    COMPUTERS: [...pcGallery],
    ACCESSORIES: [...accessoryGallery],
    SPARE_PARTS: [...sparePartsGallery],
    DISPLAYS: staticDisplays.map((d) => ({ name: d.name, image: d.image })),
  };

  if (category === "DISPLAYS") return staticDisplays;

  return map[category].map((item, index) => ({
    id: `static-${category}-${index}`,
    name: item.name,
    description: "",
    image: item.image,
    category,
    quantity: 0,
    price: 0,
    sortOrder: index + 1,
  }));
}

export async function getProductsByCategory(
  category: ProductCategoryKey,
): Promise<StoreProduct[]> {
  noStore();
  if (!hasDatabase()) return staticByCategory(category);

  try {
    const rows = await prisma.product.findMany({
      where: { category: category as ProductCategory, active: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: productSelect,
    });

    // DB connected: trust the database catalog (no static fallback)
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      image: row.image,
      category: row.category as ProductCategoryKey,
      quantity: row.quantity,
      price: row.price,
      sortOrder: row.sortOrder,
    }));
  } catch (error) {
    console.error(`[products] Failed to load ${category}`, error);
    return staticByCategory(category);
  }
}

export async function getAllActiveProducts(): Promise<StoreProduct[]> {
  noStore();
  if (!hasDatabase()) {
    return PRODUCT_TABS.flatMap((tab) => staticByCategory(tab.key));
  }

  try {
    const rows = await prisma.product.findMany({
      where: { active: true },
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { id: "asc" }],
      select: productSelect,
    });
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      image: row.image,
      category: row.category as ProductCategoryKey,
      quantity: row.quantity,
      price: row.price,
      sortOrder: row.sortOrder,
    }));
  } catch (error) {
    console.error("[products] Failed to load catalog", error);
    return PRODUCT_TABS.flatMap((tab) => staticByCategory(tab.key));
  }
}

export function toGalleryItems(products: StoreProduct[]) {
  return products.map((p) => ({
    name: p.name,
    image: p.image,
    description: p.description,
    quantity: p.quantity,
    price: p.price,
  }));
}

export function categoryHref(category: ProductCategoryKey) {
  return PRODUCT_TABS.find((t) => t.key === category)?.href ?? "/shop";
}

export function categoryLabel(category: ProductCategoryKey) {
  return PRODUCT_TABS.find((t) => t.key === category)?.label ?? category;
}
