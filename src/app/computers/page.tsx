import type { Metadata } from "next";
import { ImageGallery } from "@/components/home/image-gallery";
import { PageHero } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";

export const metadata: Metadata = {
  title: "Computers",
  description:
    "Desktop computer systems for home, office and business at Zeeshan Computers, Khanewal.",
};

export default async function ComputersPage() {
  const products = await getProductsByCategory("COMPUTERS");

  return (
    <>
      <PageHero
        eyebrow="Desktop PCs"
        title="Desktop Computer Systems"
        copy="Browse desktop PC options below. Ask on WhatsApp for current systems and pricing."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ImageGallery
            items={toGalleryItems(products)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about desktop PC availability and pricing."
          />
        </div>
      </section>
    </>
  );
}
