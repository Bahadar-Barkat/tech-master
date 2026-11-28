import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogGrid } from "@/components/home/catalog-grid";
import { CategoryRail } from "@/components/home/category-rail";
import { Button } from "@/components/ui/button";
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
    {
      id: "computers",
      eyebrow: "Desktop PCs",
      title: "Desktop computers",
      items: computers,
      href: "/computers",
    },
    {
      id: "laptops",
      eyebrow: "Portable computing",
      title: "Laptops",
      items: laptops,
      href: "/laptops",
    },
    {
      id: "displays",
      eyebrow: "Home entertainment",
      title: "LED TVs",
      items: displays,
      href: "/displays",
    },
    {
      id: "accessories",
      eyebrow: "Setup essentials",
      title: "Accessories",
      items: accessories,
      href: "/accessories",
    },
    {
      id: "spare-parts",
      eyebrow: "Hardware",
      title: "Spare parts & components",
      items: spareParts,
      href: "/spare-parts",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Shop ${site.shortName}`}
        title="Full catalog — every department"
        copy="Unlike the moving home teasers, Shop is the static full inventory: grids, prices and stock so you can compare properly."
      />
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            title="Jump by category"
            copy="Static department cards — pick a lane, then scroll the full grids below."
          />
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
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                copy={`Full ${section.title.toLowerCase()} grid — call for live models and pricing.`}
              />
              <Button asChild variant="outline" size="sm" className="mb-6 sm:mb-8">
                <Link href={section.href}>
                  Dedicated page
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <CatalogGrid items={toGalleryItems(section.items)} />
          </div>
        </section>
      ))}
    </>
  );
}
