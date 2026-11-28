"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MarqueeRail } from "@/components/home/marquee-rail";
import { useSite } from "@/components/site-provider";

/** Home department strip — opposite direction from services for visual rhythm. */
export function HomeCategoryMarquee() {
  const site = useSite();

  return (
    <MarqueeRail direction="right" duration={40} className="px-3 sm:px-4 lg:px-8">
      {site.categoryCards.map((category) => (
        <Link
          key={category.name}
          href={category.href}
          className={`${category.accent} product-card group flex w-[11.5rem] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card sm:w-[13rem]`}
        >
          <div className="relative aspect-[5/4] overflow-hidden bg-muted">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="210px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 items-start justify-between gap-2 p-3">
            <div>
              <h3 className="font-display text-sm font-bold leading-snug">{category.name}</h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                {category.copy}
              </p>
            </div>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>
      ))}
    </MarqueeRail>
  );
}

