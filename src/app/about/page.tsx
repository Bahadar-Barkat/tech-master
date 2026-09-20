import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} and proprietor ${site.owner} — computer store in Khanewal.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${site.name}`}
        copy="A local computer and electronics business serving customers in Khanewal."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg shadow-hero">
            <Image
              src="/images/owner-m-zeeshan.jpg"
              alt={`${site.owner}, proprietor of ${site.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-top"
              style={{ objectFit: "cover", objectPosition: "top" }}
              priority
            />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
              Proprietor
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">{site.owner}</h2>
            <p className="mt-2 font-semibold text-accent-blue">{site.tagline}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {site.name} is a local computer and electronics business serving customers in
              Khanewal. The store sells computers, laptops, LED/LCD displays and accessories —
              and also repairs old or broken systems.
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Whether you need a new system, a display, accessories or repair support, visit the
              store or call directly for honest guidance and current pricing.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-accent-green" />
                Sales and repair under one roof
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent-green" />
                Direct store support
              </span>
            </div>
            <div className="mt-10 space-y-3 rounded-lg border border-border bg-muted/40 p-6">
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-sm transition hover:text-primary"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {site.address}
              </a>
              <p className="flex items-center gap-3 text-sm">
                <Phone className="size-4 shrink-0 text-primary" />
                <a href={site.phoneHref} className="font-semibold hover:text-primary">
                  {site.phone}
                </a>
              </p>
            </div>
            <Button asChild className="mt-8">
              <a href={site.phoneHref}>
                <Phone />
                Call {site.owner}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
