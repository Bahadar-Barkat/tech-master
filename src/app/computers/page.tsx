import type { Metadata } from "next";
import { CatalogCategoryPage } from "@/components/home/catalog-category-page";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Desktop Computers",
  description: `Desktop computers, complete systems and PC towers at ${site.name}, Khanewal.`,
};

export default async function ComputersPage() {
  const products = await getProductsByCategory("COMPUTERS");
  return (
    <CatalogCategoryPage
      eyebrow="Desktop PCs"
      title="Desktop computers & systems"
      copy="Explore desktop setups, PC towers and workstations. Call us to ask about available systems and pricing."
      items={toGalleryItems(products)}
      cta="Call about desktop systems"
    />
  );
}
