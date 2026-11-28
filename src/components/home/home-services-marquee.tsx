"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { MarqueeRail } from "@/components/home/marquee-rail";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";

/** Home services strip — moving cards; full tabbed portfolio lives on /services. */
export function HomeServicesMarquee() {
  const site = useSite();
  const cards = site.serviceCards;

  return (
    <div className="min-w-0">
      <MarqueeRail direction="left" duration={48} className="px-3 sm:px-4 lg:px-8">
        {cards.map((item) => (
          <Link
            key={`${item.title}-${item.image}`}
            href={item.href}
            className="product-card group relative w-[16.5rem] shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:w-[18.5rem]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="300px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                unoptimized={item.image.includes("res.cloudinary.com")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/80">{item.copy}</p>
              </div>
            </div>
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <span className="text-xs font-bold text-primary">Open service tab</span>
              <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </MarqueeRail>

      <div className="mx-auto mt-6 flex max-w-[1440px] flex-col gap-3 px-3 sm:flex-row sm:px-4 lg:px-8">
        <Button asChild>
          <Link href="/services">
            <Wrench />
            Open all services
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </div>
  );
}

