import type { Metadata } from "next";
import { CatalogCategoryPage } from "@/components/home/catalog-category-page";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "LED TVs",
  description: `Explore LED TVs in a range of screen sizes at ${site.name}, Khanewal.`,
};

export default async function DisplaysPage() {
  const products = await getProductsByCategory("DISPLAYS");
  return (
    <CatalogCategoryPage
      eyebrow="LED TVs"
      title="Bring home a bigger picture"
      copy="Explore LED TV options in 32, 40, 55 and 85-inch sizes. Call us for current availability and pricing."
      items={toGalleryItems(products)}
      cta="Call about LED TVs"
    />
  );
}
