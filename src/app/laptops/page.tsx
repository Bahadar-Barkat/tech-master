import type { Metadata } from "next";
import { CatalogCategoryPage } from "@/components/home/catalog-category-page";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Laptops",
  description: `Laptop options for work, study and everyday use at ${site.name}, Khanewal.`,
};

export default async function LaptopsPage() {
  const products = await getProductsByCategory("LAPTOPS");
  return (
    <CatalogCategoryPage
      eyebrow="Portable computing"
      title="Laptops for work, study & everyday use"
      copy="Browse laptop styles and call us to ask about available models, specifications and pricing."
      items={toGalleryItems(products)}
      cta="Call about laptops"
    />
  );
}
