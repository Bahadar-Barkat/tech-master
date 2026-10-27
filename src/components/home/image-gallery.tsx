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
import { useSite } from "@/components/site-provider";
import type { GalleryItem } from "@/lib/site";
import { Phone } from "lucide-react";

type ImageGalleryProps = {
  items: readonly GalleryItem[];
  cta?: string;
  dark?: boolean;
};

/** Product rail — cards link to detail pages with contact CTAs. */
export function ImageGallery({
  items,
  cta = "Call for availability",
  dark = false,
}: ImageGalleryProps) {
  const site = useSite();
  return (
    <div className="min-w-0">
      <p
        className={`mb-3 text-xs font-medium sm:hidden ${
          dark ? "text-footer-foreground/55" : "text-muted-foreground"
        }`}
      >
        Swipe to browse →
      </p>
      <Carousel
        opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }}
        className="group/carousel w-full"
      >
        <CarouselContent className="-ml-3">
          {items.map((item) => {
            const href = item.href ?? (item.id ? `/product/${encodeURIComponent(item.id)}` : undefined);
            const card = (
              <article
                className={`product-card group/card flex h-full flex-col overflow-hidden rounded-2xl border ${
                  dark
                    ? "border-footer-foreground/15 bg-footer-foreground/5"
                    : "border-border bg-card"
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
                    dark ? "bg-footer-foreground/10" : "bg-muted"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 70vw, (max-width: 1024px) 32vw, 20vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover/card:scale-[1.03] sm:p-3"
                  />
                  {typeof item.price === "number" && item.price > 0 ? (
                    <span className="absolute bottom-2 left-2 rounded-full bg-accent-gold px-2.5 py-1 text-[11px] font-bold text-footer shadow-sm">
                      Rs {item.price.toLocaleString("en-PK")}
                    </span>
                  ) : (
                    <span className="absolute bottom-2 left-2 rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-bold text-foreground shadow-sm">
                      Call for price
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1 px-3.5 py-3">
                  <h3
                    className={`font-display text-sm font-bold leading-snug ${
                      dark ? "text-footer-foreground" : "text-foreground"
                    }`}
                  >
                    {item.name}
                  </h3>
                  {item.description ? (
                    <p
                      className={`line-clamp-2 text-[11px] leading-relaxed ${
                        dark ? "text-footer-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {item.description}
                    </p>
                  ) : null}
                  {typeof item.quantity === "number" && item.quantity > 0 ? (
                    <p className="mt-auto pt-1 text-[11px] font-semibold text-accent-cyan">
                      In stock: {item.quantity}
                    </p>
                  ) : null}
                  {href ? (
                    <p
                      className={`mt-2 text-[11px] font-bold ${
                        dark ? "text-accent-gold" : "text-primary"
                      }`}
                    >
                      View details →
                    </p>
                  ) : null}
                </div>
              </article>
            );

            return (
              <CarouselItem
                key={`${item.id ?? item.name}-${item.image}`}
                className="basis-[70%] pl-3 sm:basis-[42%] md:basis-[32%] lg:basis-[24%] xl:basis-[20%]"
              >
                {href ? (
                  <Link href={href} className="block h-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious
          className={`left-2 top-[42%] hidden size-9 sm:inline-flex ${
            dark ? "border-footer-foreground/20 bg-footer text-footer-foreground" : "bg-background/90"
          }`}
        />
        <CarouselNext
          className={`right-2 top-[42%] hidden size-9 sm:inline-flex ${
            dark ? "border-footer-foreground/20 bg-footer text-footer-foreground" : "bg-background/90"
          }`}
        />
      </Carousel>
      <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row">
        <Button asChild variant={dark ? "contact" : "default"} className="w-full sm:w-auto">
          <a href={site.phoneHref}>
            <Phone />
            {cta}
          </a>
        </Button>
        <Button asChild variant={dark ? "contact" : "outline"} className="w-full sm:w-auto">
          <a href={site.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp {site.whatsappNumber}
          </a>
        </Button>
      </div>
    </div>
  );
}
