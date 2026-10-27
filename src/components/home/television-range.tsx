"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { useSite } from "@/components/site-provider";
import { formatPkr } from "@/lib/products";
import { televisionSizes } from "@/lib/site";

/** Single LED section on home — size cards; full admin catalog lives on /displays. */
export function TelevisionRange() {
  const site = useSite();
  return (
    <section className="border-y border-border bg-secondary/60 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
        <SectionHeading
          eyebrow="LED TVs"
          title="32 · 40 · 55 · 85 inch available"
          copy="Pick a screen size, then call or WhatsApp for current models and stock. Full TV list is also on the LED TVs page."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
          {televisionSizes.map((item, index) => {
            const priceLabel = formatPkr(item.price ?? 0);
            return (
              <article
                key={item.name}
                className="product-card group relative overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03] sm:p-5"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-accent-gold px-2.5 py-1 font-display text-sm font-extrabold text-footer">
                    {site.ledSizes[index] ?? item.name.split(" ")[0]}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold sm:text-lg">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  {priceLabel ? (
                    <p className="mt-2 font-display text-lg font-bold text-primary">{priceLabel}</p>
                  ) : null}
                  <Button asChild variant="outline" className="mt-4 w-full">
                    <a href={site.phoneHref}>
                      <Phone />
                      Ask about this size
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-6">
          <Button asChild variant="outline">
            <Link href="/displays">
              Browse all LED TVs
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
