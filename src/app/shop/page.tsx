import type { Metadata } from "next";
import { CategoryRail } from "@/components/home/category-rail";
import { ImageGallery } from "@/components/home/image-gallery";
import { PageHero, SectionHeading } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description: `Browse computers, laptops, LED TVs, accessories and parts at ${site.name}.`,
};

export default async function ShopPage() {
  const [computers, laptops, displays, accessories, spareParts] = await Promise.all([
    getProductsByCategory("COMPUTERS"),
    getProductsByCategory("LAPTOPS"),
    getProductsByCategory("DISPLAYS"),
    getProductsByCategory("ACCESSORIES"),
    getProductsByCategory("SPARE_PARTS"),
  ]);
  const sections = [
    { id: "computers", eyebrow: "Desktop PCs", title: "Desktop computers", items: computers, href: "/computers" },
    { id: "laptops", eyebrow: "Portable computing", title: "Laptops", items: laptops, href: "/laptops" },
    { id: "displays", eyebrow: "Home entertainment", title: "LED TVs", items: displays, href: "/displays" },
    { id: "accessories", eyebrow: "Setup essentials", title: "Accessories", items: accessories, href: "/accessories" },
    { id: "spare-parts", eyebrow: "Hardware", title: "Spare parts & components", items: spareParts, href: "/spare-parts" },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Shop ${site.shortName}`}
        title="Browse the full range"
        copy="Find computers, laptops, LED TVs, accessories and spare parts. Products update from the admin panel — call or WhatsApp for live stock and pricing."
      />
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading title="Shop by category" />
          <CategoryRail />
        </div>
      </section>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`scroll-mt-24 border-t border-border py-10 sm:py-16 lg:py-20 ${
            index % 2 === 1 ? "bg-muted/40" : ""
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              copy={`Browse ${section.title.toLowerCase()} and call us for current models, stock and pricing.`}
            />
            <ImageGallery items={toGalleryItems(section.items)} />
          </div>
        </section>
      ))}
    </>
  );
}
