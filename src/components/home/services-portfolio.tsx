"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronRight, LayoutGrid, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";
import { serviceItemHref, slugifyServiceName } from "@/lib/service-content";
import type { ServiceCategoryId } from "@/lib/site";

type ServicesPortfolioProps = {
  showPageLink?: boolean;
  /** Full Amazon-style sidebar layout (services page). Compact for embeds. */
  layout?: "sidebar" | "compact";
};

function ServicesPortfolioInner({
  showPageLink = true,
  layout = "sidebar",
}: ServicesPortfolioProps) {
  const site = useSite();
  const galleries = site.serviceGalleries;
  const searchParams = useSearchParams();
  const catFromUrl = searchParams.get("cat");

  const resolveCat = (value: string | null) => {
    if (value && galleries.some((g) => g.id === value)) return value;
    return galleries[0]?.id || "laptop";
  };

  const [active, setActive] = useState<string>(() => resolveCat(catFromUrl));
  const current = galleries.find((c) => c.id === active) ?? galleries[0];
  const galleryIds = galleries.map((g) => g.id).join(",");

  useEffect(() => {
    const next = resolveCat(catFromUrl);
    setActive(next);
    if (!catFromUrl) return;
    requestAnimationFrame(() => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const el = document.getElementById(
        desktop ? `service-side-${next}` : `service-chip-${next}`,
      );
      el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
  }, [catFromUrl, galleryIds]);

  if (!current) return null;

  const selectCat = (id: string) => {
    setActive(id as ServiceCategoryId);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.pathname.startsWith("/services")) {
      url.searchParams.set("cat", id);
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  };

  const categoryButton = (cat: (typeof galleries)[number], variant: "side" | "chip") => {
    const thumb = cat.images[0]?.image || "/images/tech-master/micro-solder.jpg";
    const isActive = cat.id === active;
    const count = cat.images.length;

    if (variant === "chip") {
      return (
        <button
          key={`chip-${cat.id}`}
          type="button"
          id={`service-chip-${cat.id}`}
          onClick={() => selectCat(cat.id)}
          className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-left transition ${
            isActive
              ? "border-primary bg-primary text-white shadow-sm"
              : "border-border bg-card text-foreground hover:border-primary/40"
          }`}
        >
          <span className="relative size-7 shrink-0 overflow-hidden rounded-full border border-white/20">
            <Image
              src={thumb}
              alt=""
              fill
              sizes="28px"
              className="object-cover"
              unoptimized={thumb.includes("res.cloudinary.com")}
            />
          </span>
          <span className="text-xs font-bold whitespace-nowrap">{cat.label}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
              isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
            }`}
          >
            {count}
          </span>
        </button>
      );
    }

    return (
      <button
        key={`side-${cat.id}`}
        type="button"
        id={`service-side-${cat.id}`}
        onClick={() => selectCat(cat.id)}
        className={`group flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition ${
          isActive
            ? "bg-primary/8 ring-1 ring-primary/25"
            : "hover:bg-muted/70"
        }`}
      >
        <span
          className={`h-10 w-1 shrink-0 rounded-full transition ${
            isActive ? "bg-primary" : "bg-transparent group-hover:bg-border"
          }`}
          aria-hidden
        />
        <span
          className={`relative size-10 shrink-0 overflow-hidden rounded-md border ${
            isActive ? "border-primary/35" : "border-border"
          }`}
        >
          <Image
            src={thumb}
            alt=""
            fill
            sizes="40px"
            className="object-cover"
            unoptimized={thumb.includes("res.cloudinary.com")}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block truncate text-sm leading-snug ${
              isActive ? "font-extrabold text-foreground" : "font-semibold text-foreground"
            }`}
          >
            {cat.label}
          </span>
          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
            {count} photo{count === 1 ? "" : "s"}
          </span>
        </span>
        <ChevronRight
          className={`size-4 shrink-0 transition ${
            isActive ? "text-primary opacity-100" : "text-muted-foreground/50 opacity-0 group-hover:opacity-100"
          }`}
        />
      </button>
    );
  };

  const resultsPanel = (
    <div className="min-w-0 flex-1">
      <div className="mb-4 flex flex-col gap-3 border-b border-border pb-4 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            <LayoutGrid className="size-3.5 text-primary" />
            Service results
          </p>
          <h3 className="font-display text-xl font-bold sm:text-2xl">{current.label}</h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{current.hint}</p>
        </div>
        <p className="shrink-0 text-xs font-semibold text-muted-foreground sm:text-sm">
          {current.images.length} result{current.images.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-2 xl:grid-cols-3">
        {current.images.map((item) => {
          const slug = item.slug || slugifyServiceName(item.name);
          const href = serviceItemHref(current.id, slug);
          return (
            <Link
              key={`${current.id}-${slug}`}
              href={href}
              className="product-card group overflow-hidden rounded-xl border border-border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  unoptimized={item.image.includes("res.cloudinary.com")}
                />
              </div>
              <div className="px-2.5 py-2.5 sm:px-3 sm:py-3">
                <p className="text-[11px] font-semibold leading-snug sm:text-sm">{item.name}</p>
                <p className="mt-1 text-[10px] font-bold text-primary sm:text-[11px]">
                  View details →
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button asChild>
            <a href={site.phoneHref}>
              <Phone />
              Call about {current.label}
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
        {showPageLink ? (
          <Button asChild variant="link" className="h-auto justify-start p-0 font-bold sm:justify-end">
            <Link href={`/services?cat=${active}`}>
              Open full services page
              <ArrowRight />
            </Link>
          </Button>
        ) : null}
      </div>
    </div>
  );

  if (layout === "compact") {
    return (
      <div className="min-w-0">
        <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-2 scrollbar-thin">
          {galleries.map((cat) => categoryButton(cat, "chip"))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground sm:hidden">Swipe services · tap to open</p>
        <div className="mt-5">{resultsPanel}</div>
      </div>
    );
  }

  /* Amazon-style: sticky left department list + right results */
  return (
    <div className="min-w-0">
      {/* Mobile / tablet: chip rail (sidebar becomes drawer-like scroll) */}
      <div className="mb-4 lg:hidden">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
          Departments
        </p>
        <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 scrollbar-thin">
          {galleries.map((cat) => categoryButton(cat, "chip"))}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="border-b border-border bg-muted/40 px-4 py-3">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
                Department
              </p>
              <p className="mt-1 text-sm font-bold text-foreground">All repair services</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {galleries.length} categories · pick one
              </p>
            </div>
            <nav
              className="max-h-[min(70vh,36rem)] space-y-0.5 overflow-y-auto p-2"
              aria-label="Service categories"
            >
              {galleries.map((cat) => categoryButton(cat, "side"))}
            </nav>
          </div>
        </aside>

        {resultsPanel}
      </div>
    </div>
  );
}

export function ServicesPortfolio(props: ServicesPortfolioProps) {
  return (
    <Suspense fallback={<div className="min-h-[16rem] rounded-xl bg-muted/40" aria-hidden />}>
      <ServicesPortfolioInner {...props} />
    </Suspense>
  );
}
