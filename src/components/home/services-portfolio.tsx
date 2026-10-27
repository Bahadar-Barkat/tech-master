"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  HardDrive,
  Laptop,
  MonitorCog,
  Settings,
  AppWindow,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";
import type { ServiceCategoryId } from "@/lib/site";

const icons: Record<string, typeof Wrench> = {
  desktop: Cpu,
  laptop: Laptop,
  display: MonitorCog,
  software: AppWindow,
  spares: HardDrive,
  tools: Wrench,
  setup: Settings,
};

type ServicesPortfolioProps = {
  showPageLink?: boolean;
};

export function ServicesPortfolio({ showPageLink = true }: ServicesPortfolioProps) {
  const site = useSite();
  const galleries = site.serviceGalleries;
  const [active, setActive] = useState<string>(galleries[0]?.id || "laptop");
  const current = galleries.find((c) => c.id === active) ?? galleries[0];

  if (!current) return null;

  return (
    <div className="min-w-0">
      <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-2 scrollbar-thin sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7">
        {galleries.map((cat) => {
          const Icon = icons[cat.id] || Wrench;
          const isActive = cat.id === active;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id as ServiceCategoryId)}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition sm:gap-3 sm:px-3 sm:py-3 ${
                isActive
                  ? "border-primary bg-background shadow-sm ring-1 ring-primary/30"
                  : "border-border/60 bg-background/80 hover:border-border hover:shadow-sm"
              } w-[min(78vw,16.5rem)] sm:w-auto`}
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-md border shadow-sm sm:size-12 ${
                  isActive
                    ? "border-primary/20 bg-primary/10 text-primary"
                    : "border-border bg-background text-primary"
                }`}
              >
                <Icon className="size-4 sm:size-5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-foreground">{cat.label}</span>
                <span className="mt-0.5 hidden truncate text-[11px] text-muted-foreground sm:block">
                  {cat.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted-foreground sm:hidden">Swipe categories · tap to open</p>

      <div className="mt-6 sm:mt-8">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3">
          <div>
            <h3 className="font-display text-lg font-bold sm:text-xl">{current.label}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{current.hint}</p>
          </div>
          <p className="text-xs font-semibold text-muted-foreground">
            {current.images.length} photos
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {current.images.map((item) => (
            <article
              key={`${current.id}-${item.image}`}
              className="product-card group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03] sm:p-3"
                />
              </div>
              <p className="px-2 py-2 text-[11px] font-semibold leading-snug sm:px-3 sm:py-2.5 sm:text-sm">
                {item.name}
              </p>
            </article>
          ))}
        </div>
      </div>

      {showPageLink ? (
        <div className="mt-6 sm:mt-8">
          <Button asChild className="w-full sm:w-auto">
            <Link href="/services">
              Open Full Services Page
              <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
