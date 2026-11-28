import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone, User } from "lucide-react";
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
        copy="Call, WhatsApp, email, or visit the shop — details match our visiting card."
      />

      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-3 sm:px-4 lg:gap-8 lg:px-8">
          {/* Mobile: stacked. Desktop: Get in touch | Visiting card side by side */}
          <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
            <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-bold">Get in touch</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Laptop, computer, phone/tablet, chip-level repair, networking and IT solutions.
              </p>

              <div className="mt-5 space-y-2 text-sm">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <User className="size-4 text-primary" />
                  {site.ownerName}
                </p>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Mail className="size-4 text-primary" />
                  {site.email}
                </a>
              </div>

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
                <Button asChild size="lg" variant="outline" className="w-full justify-start">
                  <a href={site.emailHref}>
                    <Mail />
                    Email {site.email}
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

            <div className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <div className="border-b border-border px-4 py-3 sm:px-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Visiting card
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Official Tech Master card from the shop
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full min-h-[13.5rem] bg-muted sm:min-h-[16rem] lg:min-h-[18rem]">
                <Image
                  src={site.cardSrc}
                  alt={`${site.name} visiting card — ${site.ownerName}`}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-3 sm:p-4"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Map below both cards on desktop; after stack on mobile */}
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <StoreMap className="h-[280px] w-full sm:h-[340px] lg:h-[400px]" />
          </div>
        </div>
      </section>
    </>
  );
}
