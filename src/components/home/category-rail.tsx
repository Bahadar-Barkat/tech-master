"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

/** Compact horizontal category rail — distinct from Zeeshan's CategoryGrid cards. */
export function CategoryRail() {
  const site = useSite();

  return (
    <div className="scrollbar-thin -mx-3 flex gap-3 overflow-x-auto px-3 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6">
      {site.categoryCards.map((category) => (
        <Link
          key={category.name}
          href={category.href}
          className={`${category.accent} group flex min-w-[9.5rem] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card sm:min-w-0`}
        >
          <div className="relative aspect-[5/4] overflow-hidden bg-muted">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 42vw, 16vw"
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
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-accent-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>
      ))}
    </div>
  );
}
