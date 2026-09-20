import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { StoreMap } from "@/components/contact/store-map";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} at ${site.phone} — ${site.address}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Need a Computer or Electronics Product?"
        copy="Contact Zeeshan Computers to check product availability, pricing or service information."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-3 sm:gap-10 sm:px-4 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-border bg-card p-5 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold sm:text-2xl">Get in Touch</h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Call or visit the store in Computer Market, Khanewal. For quick chat, use the green
              WhatsApp button at the bottom right.
            </p>
            <div className="mt-6 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={site.phoneHref}>
                  <Phone />
                  Call Now
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href={site.directionsHref} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get Directions
                </a>
              </Button>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex items-start gap-3 rounded-md border border-border bg-muted/40 p-4 text-sm transition hover:border-primary/40 hover:bg-muted"
            >
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <strong className="block font-semibold text-foreground">{site.address}</strong>
                <span className="mt-1 inline-flex items-center gap-1 text-muted-foreground">
                  Open live location on Google Maps
                  <ExternalLink className="size-3.5" />
                </span>
              </span>
            </a>
          </div>
          <div className="rounded-lg bg-contact p-5 text-background sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
              Visit Our Store
            </p>
            <h2 className="mt-3 font-display text-xl font-bold sm:mt-4 sm:text-2xl">{site.name}</h2>
            <p className="mt-1 text-sm text-background/70">{site.tagline}</p>
            <address className="mt-5 space-y-3 not-italic text-sm text-background/85 sm:mt-8 sm:space-y-4 sm:text-base">
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="flex gap-3 transition hover:text-primary"
              >
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                {site.address}
              </a>
              <p className="flex gap-3">
                <Phone className="size-5 shrink-0 text-primary" />
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
              <p className="text-sm text-background/65">Proprietor: {site.owner}</p>
            </address>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1440px] px-3 sm:mt-12 sm:px-4 lg:px-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold sm:text-2xl">Live Store Location</h2>
              <p className="mt-1 text-sm text-muted-foreground">{site.address}</p>
            </div>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={site.directionsHref} target="_blank" rel="noreferrer">
                <MapPin />
                Open in Google Maps
              </a>
            </Button>
          </div>
          <div className="overflow-hidden rounded-lg border border-border shadow-card">
            <StoreMap className="h-[280px] w-full sm:h-[420px]" />
          </div>
        </div>
      </section>
    </>
  );
}
