import type { Metadata } from "next";
import { ImageGallery } from "@/components/home/image-gallery";
import { PageHero } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Computer accessories including keyboards, mice, headsets, cables and storage.",
};

export default async function AccessoriesPage() {
  const products = await getProductsByCategory("ACCESSORIES");

  return (
    <>
      <PageHero
        eyebrow="Accessories"
        title="Keyboards, Mice & Accessories"
        copy="Essential accessories grouped together — ask on WhatsApp about current stock and pricing."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ImageGallery
            items={toGalleryItems(products)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about computer accessories availability and pricing."
          />
        </div>
      </section>
    </>
  );
}
