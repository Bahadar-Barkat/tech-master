import type { Metadata } from "next";
import { CatalogCategoryPage } from "@/components/home/catalog-category-page";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Computer Spare Parts",
  description: `Computer components, upgrade parts and laptop spares at ${site.name}.`,
};

export default async function SparePartsPage() {
  const products = await getProductsByCategory("SPARE_PARTS");
  return (
    <CatalogCategoryPage
      eyebrow="Components & spare parts"
      title="Parts for repairs and upgrades"
      copy="Browse RAM, storage, drives and core PC components. Contact us to ask about compatibility and stock."
      items={toGalleryItems(products)}
      cta="Call about spare parts"
    />
  );
}
