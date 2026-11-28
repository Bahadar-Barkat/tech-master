"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";
import type { GalleryItem } from "@/lib/site";

type CatalogGridProps = {
  items: readonly GalleryItem[];
  cta?: string;
};

/** Full catalog layout for dedicated category / shop pages (not a home marquee). */
export function CatalogGrid({ items, cta = "Call for availability" }: CatalogGridProps) {
  const site = useSite();

  if (!items.length) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-muted/40 px-4 py-10 text-center text-sm text-muted-foreground">
        No items listed yet — call the shop for current stock.
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <p className="mb-4 text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{items.length}</span> items · tap a card for details
      </p>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => {
          const href = item.href ?? (item.id ? `/product/${encodeURIComponent(item.id)}` : undefined);
          const card = (
            <article className="product-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {typeof item.price === "number" && item.price > 0 ? (
                  <span className="absolute bottom-2 left-2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                    Rs {item.price.toLocaleString("en-PK")}
                  </span>
                ) : (
                  <span className="absolute bottom-2 left-2 rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-bold text-foreground shadow-sm">
                    Call for price
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1 px-3.5 py-3">
                <h3 className="font-display text-sm font-bold leading-snug sm:text-base">{item.name}</h3>
                {item.description ? (
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                    {item.description}
                  </p>
                ) : null}
                {typeof item.quantity === "number" && item.quantity > 0 ? (
                  <p className="mt-auto pt-1 text-[11px] font-semibold text-primary">
                    In stock: {item.quantity}
                  </p>
                ) : (
                  <p className="mt-auto pt-1 text-[11px] text-muted-foreground">Ask for availability</p>
                )}
                {href ? (
                  <p className="mt-2 text-[11px] font-bold text-primary sm:text-xs">View details →</p>
                ) : null}
              </div>
            </article>
          );

          return href ? (
            <Link
              key={`${item.id ?? item.name}-${item.image}`}
              href={href}
              className="block h-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {card}
            </Link>
          ) : (
            <div key={`${item.name}-${item.image}`}>{card}</div>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="w-full sm:w-auto">
          <a href={site.phoneHref}>
            <Phone />
            {cta}
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full sm:w-auto">
          <Link href="/contact">Contact the shop</Link>
        </Button>
      </div>
    </div>
  );
}
