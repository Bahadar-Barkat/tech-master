"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { MarqueeRail } from "@/components/home/marquee-rail";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";
import type { GalleryItem } from "@/lib/site";

type HomeProductMarqueeProps = {
  items: readonly GalleryItem[];
  href: string;
  ctaLabel: string;
  direction?: "left" | "right";
  dark?: boolean;
  duration?: number;
};

/** Home-only teaser strip — auto-scrolls; dedicated pages use the full catalog grid. */
export function HomeProductMarquee({
  items,
  href,
  ctaLabel,
  direction = "left",
  dark = false,
  duration = 44,
}: HomeProductMarqueeProps) {
  const site = useSite();
  if (!items.length) return null;

  return (
    <div className="min-w-0">
      <MarqueeRail direction={direction} duration={Math.min(duration, 36)}>
        {items.map((item) => {
          const cardHref = item.href ?? href;
          return (
            <Link
              key={`${item.id ?? item.name}-${item.image}`}
              href={cardHref}
              className={`product-card group relative block w-[12.5rem] shrink-0 overflow-hidden rounded-2xl border sm:w-[15.5rem] ${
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
                  quality={85}
                  sizes="250px"
                  className="object-contain p-2.5 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {typeof item.price === "number" && item.price > 0 ? (
                  <span className="absolute bottom-2 left-2 rounded-md bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
                    Rs {item.price.toLocaleString("en-PK")}
                  </span>
                ) : null}
              </div>
              <div className="px-3 py-2.5">
                <p
                  className={`truncate text-sm font-bold ${
                    dark ? "text-footer-foreground" : "text-foreground"
                  }`}
                >
                  {item.name}
                </p>
                <p
                  className={`mt-0.5 text-[11px] font-semibold ${
                    dark ? "text-accent-gold" : "text-primary"
                  }`}
                >
                  Preview →
                </p>
              </div>
            </Link>
          );
        })}
      </MarqueeRail>

      <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center">
        <Button asChild variant={dark ? "contact" : "default"} className="w-full sm:w-auto">
          <Link href={href}>
            {ctaLabel}
            <ArrowRight />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className={`w-full sm:w-auto ${
            dark ? "border-footer-foreground/25 bg-transparent text-footer-foreground hover:bg-footer-foreground/10" : ""
          }`}
        >
          <a href={site.phoneHref}>
            <Phone />
            Call for stock
          </a>
        </Button>
      </div>
    </div>
  );
}
