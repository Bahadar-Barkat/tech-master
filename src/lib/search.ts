import {
  categoryHref,
  getAllActiveProducts,
  type ProductCategoryKey,
  type StoreProduct,
} from "@/lib/products";

export type ProductSearchResult = {
  name: string;
  image: string;
  href: string;
  type: string;
};

function typeForCategory(category: ProductCategoryKey) {
  switch (category) {
    case "LAPTOPS":
      return "Laptop";
    case "COMPUTERS":
      return "Desktop PC";
    case "ACCESSORIES":
      return "Accessory";
    case "SPARE_PARTS":
      return "Spare Part";
    case "DISPLAYS":
      return "Display";
    default:
      return "Product";
  }
}

function toSearchResult(product: StoreProduct): ProductSearchResult {
  return {
    name: product.name,
    image: product.image,
    href: categoryHref(product.category),
    type: typeForCategory(product.category),
  };
}

/** Match products only — no category/page index results. */
export function filterProducts(catalog: ProductSearchResult[], query: string, limit = 10) {
  const q = query.trim().toLowerCase();
  if (q.length < 1) return [];

  const scored = catalog
    .map((item) => {
      const name = item.name.toLowerCase();
      const type = item.type.toLowerCase();
      let score = 0;

      if (name === q) score = 100;
      else if (name.startsWith(q)) score = 85;
      else if (name.includes(q)) score = 70;
      else if (type.includes(q)) score = 55;
      else if (q.includes("laptop") && type === "laptop") score = 50;
      else if (
        (q.includes("pc") || q.includes("desktop") || q.includes("computer")) &&
        type === "desktop pc"
      )
        score = 50;
      else if (
        (q.includes("led") || q.includes("lcd") || q.includes("tv") || q.includes("display")) &&
        type === "display"
      )
        score = 50;
      else if (
        (q.includes("ram") ||
          q.includes("ssd") ||
          q.includes("hdd") ||
          q.includes("gpu") ||
          q.includes("part")) &&
        type === "spare part"
      )
        score = 50;
      else if (
        (q.includes("mouse") ||
          q.includes("keyboard") ||
          q.includes("headset") ||
          q.includes("speaker") ||
          q.includes("cable")) &&
        type === "accessory"
      )
        score = 50;

      return { item, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));

  return scored.slice(0, limit).map((row) => row.item);
}

export async function buildSearchCatalog(): Promise<ProductSearchResult[]> {
  const products = await getAllActiveProducts();
  return products.map(toSearchResult);
}

export async function searchProductsAsync(query: string, limit = 10) {
  const catalog = await buildSearchCatalog();
  return filterProducts(catalog, query, limit);
}
