"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import type { GalleryItem } from "@/lib/site";
import { site } from "@/lib/site";

type ImageGalleryProps = {
  items: readonly GalleryItem[];
  /** WhatsApp message when user taps the single CTA */
  whatsappMessage?: string;
  cta?: string;
  dark?: boolean;
};

function whatsappHref(message?: string) {
  if (!message) return site.whatsappHref;
  return `${site.whatsappHref}?text=${encodeURIComponent(message)}`;
}

/** Image-first carousel — one WhatsApp CTA only (no duplicate buttons). */
export function ImageGallery({
  items,
  whatsappMessage = "Hi Zeeshan Computers, I want to ask about product availability and pricing.",
  cta = "Ask on WhatsApp",
  dark = false,
}: ImageGalleryProps) {
  return (
    <div className="min-w-0">
      <p
        className={`mb-3 text-xs font-medium sm:hidden ${
          dark ? "text-background/55" : "text-muted-foreground"
        }`}
      >
        Swipe to browse →
      </p>
      <Carousel
        opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }}
        className="group/carousel w-full"
      >
        <CarouselContent className="-ml-2 sm:-ml-3">
          {items.map((item) => (
            <CarouselItem
              key={`${item.name}-${item.image}`}
              className="basis-[78%] pl-2 sm:basis-[48%] sm:pl-3 md:basis-[36%] lg:basis-[28%] xl:basis-[22%]"
            >
              <article
                className={`product-card group/card flex h-full flex-col overflow-hidden rounded-lg border ${
                  dark ? "border-background/15 bg-background/5" : "border-border bg-card"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 36vw, 22vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover/card:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 py-2.5 sm:px-4 sm:py-3">
                  <h3
                    className={`text-xs font-bold leading-snug sm:text-sm ${
                      dark ? "text-background" : "text-foreground"
                    }`}
                  >
                    {item.name}
                  </h3>
                  {item.description ? (
                    <p
                      className={`mt-1 line-clamp-2 text-[11px] leading-relaxed sm:text-xs ${
                        dark ? "text-background/70" : "text-muted-foreground"
                      }`}
                    >
                      {item.description}
                    </p>
                  ) : null}
                  {typeof item.price === "number" && item.price > 0 ? (
                    <p
                      className={`mt-1.5 text-sm font-bold sm:text-base ${
                        dark ? "text-background" : "text-foreground"
                      }`}
                    >
                      Rs {item.price.toLocaleString("en-PK")}
                    </p>
                  ) : null}
                  {typeof item.quantity === "number" && item.quantity > 0 ? (
                    <p
                      className={`mt-1.5 text-[11px] font-semibold sm:text-xs ${
                        dark ? "text-accent-sky" : "text-accent-blue"
                      }`}
                    >
                      Qty available: {item.quantity}
                    </p>
                  ) : null}
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          className={`left-2 top-[38%] hidden size-9 sm:inline-flex ${
            dark ? "border-background/20 bg-foreground text-background" : "bg-background/90"
          }`}
        />
        <CarouselNext
          className={`right-2 top-[38%] hidden size-9 sm:inline-flex ${
            dark ? "border-background/20 bg-foreground text-background" : "bg-background/90"
          }`}
        />
      </Carousel>
      <div className="mt-5 sm:mt-6">
        <Button asChild variant={dark ? "contact" : "default"} className="w-full sm:w-auto">
          <a href={whatsappHref(whatsappMessage)} target="_blank" rel="noreferrer">
            {cta}
          </a>
        </Button>
      </div>
    </div>
  );
}
