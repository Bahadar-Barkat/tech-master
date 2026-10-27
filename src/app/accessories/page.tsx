import type { Metadata } from "next";
import { CatalogCategoryPage } from "@/components/home/catalog-category-page";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessories",
  description: `Computer keyboards, mice, audio and accessories at ${site.name}.`,
};

export default async function AccessoriesPage() {
  const products = await getProductsByCategory("ACCESSORIES");
  return (
    <CatalogCategoryPage
      eyebrow="Computer accessories"
      title="Keyboards, mice, audio & more"
      copy="Explore useful computer accessories for your home, study or office setup."
      items={toGalleryItems(products)}
      cta="Call about accessories"
    />
  );
}
