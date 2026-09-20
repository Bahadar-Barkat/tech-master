import type { Metadata } from "next";
import { ImageGallery } from "@/components/home/image-gallery";
import { PageHero } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";

export const metadata: Metadata = {
  title: "Laptops",
  description: "Laptops for work, study and everyday computing at Zeeshan Computers, Khanewal.",
};

export default async function LaptopsPage() {
  const products = await getProductsByCategory("LAPTOPS");

  return (
    <>
      <PageHero
        eyebrow="Laptops"
        title="Laptops for Work & Everyday Computing"
        copy="Browse laptop options below. Ask on WhatsApp for current models, specifications and pricing."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ImageGallery
            items={toGalleryItems(products)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about laptop availability and pricing."
          />
        </div>
      </section>
    </>
  );
}
