import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogGrid } from "@/components/home/catalog-grid";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import type { GalleryItem } from "@/lib/site";

type CatalogCategoryPageProps = {
  eyebrow: string;
  title: string;
  copy: string;
  items: GalleryItem[];
  cta?: string;
  relatedHref?: string;
  relatedLabel?: string;
};

/** Dedicated category page — full grid catalog (home uses marquees instead). */
export function CatalogCategoryPage({
  eyebrow,
  title,
  copy,
  items,
  cta,
  relatedHref = "/shop",
  relatedLabel = "Browse full shop",
}: CatalogCategoryPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} copy={copy} />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
            <p className="text-sm text-muted-foreground">
              Full catalog view · compare options, then call for live stock
            </p>
            <Button asChild variant="outline" size="sm">
              <Link href={relatedHref}>
                {relatedLabel}
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <CatalogGrid items={items} cta={cta} />
        </div>
      </section>
    </>
  );
}
