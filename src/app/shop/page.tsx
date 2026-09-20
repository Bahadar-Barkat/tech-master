import type { Metadata } from "next";
import { ImageGallery } from "@/components/home/image-gallery";
import { CategoryGrid } from "@/components/home/product-carousel";
import { PageHero, SectionHeading } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse all products — computers, laptops, displays, accessories and spare parts at Zeeshan Computers.",
};

export default async function ShopPage() {
  const [laptops, computers, accessories, spareParts] = await Promise.all([
    getProductsByCategory("LAPTOPS"),
    getProductsByCategory("COMPUTERS"),
    getProductsByCategory("ACCESSORIES"),
    getProductsByCategory("SPARE_PARTS"),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Shop all"
        title="Everything We Sell"
        copy="Browse computers, laptops, accessories and spare parts in one place. Ask on WhatsApp for current availability and pricing."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading title="Shop by Category" />
          <CategoryGrid />
        </div>
      </section>
      <section id="laptops" className="scroll-mt-24 border-t border-border py-10 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading eyebrow="Laptops" title="Laptops" />
          <ImageGallery
            items={toGalleryItems(laptops)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about laptop availability and pricing."
          />
        </div>
      </section>
      <section
        id="computers"
        className="scroll-mt-24 border-t border-border bg-muted/40 py-10 sm:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading eyebrow="Desktop PCs" title="Desktop Computers" />
          <ImageGallery
            items={toGalleryItems(computers)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about desktop PC availability and pricing."
          />
        </div>
      </section>
      <section id="accessories" className="scroll-mt-24 border-t border-border py-10 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading eyebrow="Accessories" title="Keyboards, Mice & More" />
          <ImageGallery
            items={toGalleryItems(accessories)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about computer accessories availability and pricing."
          />
        </div>
      </section>
      <section
        id="spare-parts"
        className="scroll-mt-24 border-t border-border bg-muted/40 py-10 sm:py-16 lg:pb-24"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading eyebrow="Spare parts" title="RAM, SSD, DVD & Components" />
          <ImageGallery
            items={toGalleryItems(spareParts)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about spare parts and components availability."
          />
        </div>
      </section>
    </>
  );
}
