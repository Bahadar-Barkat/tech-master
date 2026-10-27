import { ImageGallery } from "@/components/home/image-gallery";
import { PageHero } from "@/components/ui/section";
import type { GalleryItem } from "@/lib/site";

type CatalogCategoryPageProps = {
  eyebrow: string;
  title: string;
  copy: string;
  items: GalleryItem[];
  cta?: string;
};

export function CatalogCategoryPage({
  eyebrow,
  title,
  copy,
  items,
  cta,
}: CatalogCategoryPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} copy={copy} />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ImageGallery items={items} cta={cta} />
        </div>
      </section>
    </>
  );
}
