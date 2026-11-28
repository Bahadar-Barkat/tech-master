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
        copy="Call, WhatsApp, or visit the shop for stock, pricing and repair support."
      />

      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-bold">Get in touch</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Ask about laptop, mobile or PC repair, Windows/software setup, parts or accessories.
            </p>

            <div className="mt-6 space-y-2.5">
              {site.phones.map((phone) => (
                <Button key={phone.number} asChild size="lg" className="w-full justify-start">
                  <a href={phone.href}>
                    <Phone />
                    {phone.number}
                  </a>
                </Button>
              ))}
              <Button asChild size="lg" variant="outline" className="w-full justify-start">
                <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Visit the shop
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-foreground">{site.address}</p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <a href={site.directionsHref} target="_blank" rel="noreferrer">
                    <MapPin />
                    Get directions
                  </a>
                </Button>
                <Button asChild variant="ghost" className="w-full sm:w-auto">
                  <a href={site.mapsHref} target="_blank" rel="noreferrer">
                    Open in Google Maps
                    <ExternalLink className="size-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <StoreMap className="h-[300px] w-full sm:h-full sm:min-h-[420px]" />
          </div>
        </div>
      </section>
    </>
  );
}
