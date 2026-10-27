"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ActionLink } from "@/components/ui/section";
import { categories, featuredCategories, products, site } from "@/lib/site";
import { Phone } from "lucide-react";

type CarouselItemData = {
  category: string;
  name: string;
  copy: string;
  image: string;
  href: string;
};

export function ProductCarousel({
  items = products,
}: {
  items?: readonly CarouselItemData[];
}) {
  return (
    <Carousel
      opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }}
      className="group/carousel"
    >
      <CarouselContent className="-ml-3">
        {items.map((item) => (
          <CarouselItem
            key={`${item.category}-${item.name}`}
            className="basis-[78%] pl-3 sm:basis-[46%] md:basis-[38%] lg:basis-[30%] xl:basis-[23%]"
          >
            <article className="product-card group/card h-full overflow-hidden rounded-lg border border-border bg-card">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 23vw"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-extrabold tracking-[0.18em] text-primary">
                  {item.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold">{item.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <ActionLink href={item.href} />
                  <Button asChild size="sm" variant="outline">
                    <a href={site.phoneHref}>
                      <Phone />
                      Call for price
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-3 top-[34%] hidden bg-background/90 sm:inline-flex" />
      <CarouselNext className="right-3 top-[34%] hidden bg-background/90 sm:inline-flex" />
    </Carousel>
  );
}

export function FeaturedCategoriesCarousel() {
  return <ProductCarousel items={featuredCategories} />;
}

/** @deprecated Prefer CategoryRail for the 786 brand look. Kept for compatibility. */
export function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.name}
          href={category.href}
          className={`category-card ${category.accent} group relative min-h-72 overflow-hidden rounded-2xl border border-border bg-card`}
        >
          <Image
            src={category.image}
            alt={category.name}
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="category-scrim absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold text-on-image sm:text-2xl">{category.name}</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-on-image-muted">{category.copy}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent-gold">
              Explore →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
