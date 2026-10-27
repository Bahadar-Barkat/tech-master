import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { StoreMap } from "@/components/contact/store-map";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { getSiteConfig } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  return {
    title: "Contact",
    description: `Call ${site.name} or visit ${site.address}.`,
  };
}

export default async function ContactPage() {
  const site = await getSiteConfig();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={`Talk to ${site.name}.`}
        copy="Call or WhatsApp for laptops, computers, LED TVs, accessories, spare parts and guaranteed repairs."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-3 sm:px-4 lg:grid-cols-2 lg:gap-10 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-bold">Call or WhatsApp</h2>
            <p className="mt-3 text-muted-foreground">
              Ask about current stock, pricing, LED TV sizes (32 / 40 / 55 / 85) or repair service.
            </p>
            <div className="mt-6 grid gap-3">
              {site.phones.map((phone) => (
                <Button key={phone.number} asChild size="lg" className="w-full justify-start">
                  <a href={phone.href}>
                    <Phone />
                    {phone.number}
                    {phone.whatsapp ? " · WhatsApp" : ""}
                  </a>
                </Button>
              ))}
              <Button asChild size="lg" variant="outline" className="w-full justify-start">
                <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                  Open WhatsApp chat
                </a>
              </Button>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm transition hover:border-primary/40"
            >
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <strong className="block font-semibold text-foreground">{site.address}</strong>
                <span className="mt-1 inline-flex items-center gap-1 text-muted-foreground">
                  Open location on Google Maps
                  <ExternalLink className="size-3.5" />
                </span>
              </span>
            </a>
          </div>
          <div className="rounded-3xl border border-border bg-contact p-5 text-footer-foreground sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-gold">
              Visit our store
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold">{site.name}</h2>
            <p className="mt-2 text-footer-foreground/70">{site.tagline}</p>
            <address className="mt-6 space-y-4 not-italic text-sm text-footer-foreground/85">
              <p className="flex gap-3">
                <MapPin className="size-5 shrink-0 text-accent-gold" />
                {site.address}
              </p>
              {site.phones.map((phone) => (
                <p key={phone.number} className="flex gap-3">
                  <Phone className="size-5 shrink-0 text-accent-cyan" />
                  <a href={phone.href}>{phone.number}</a>
                </p>
              ))}
            </address>
            <Button
              asChild
              variant="outline"
              className="mt-6 border-footer-foreground/25 text-footer-foreground hover:bg-footer-foreground/10 hover:text-footer-foreground"
            >
              <a href={site.directionsHref} target="_blank" rel="noreferrer">
                <MapPin />
                Get directions
              </a>
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <h2 className="font-display text-xl font-bold sm:text-2xl">Find us in Khanewal</h2>
          <p className="mt-1 text-sm text-muted-foreground">{site.address}</p>
          <div className="mt-4 overflow-hidden rounded-3xl border border-border shadow-card">
            <StoreMap className="h-[280px] w-full sm:h-[420px]" />
          </div>
        </div>
      </section>
    </>
  );
}
