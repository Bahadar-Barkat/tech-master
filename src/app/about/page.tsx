import type { Metadata } from "next";
import { Computer, HardDrive, MapPin, Phone, ShieldCheck, Tv, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, a local computer, laptop and LED TV shop in Khanewal.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the store"
        title="Laptop House — sales & service in Khanewal."
        copy={`${site.name} brings computers, laptops, LED TVs, accessories and guaranteed repair support together at Computer Market.`}
      />
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-8">
          <p className="text-lg leading-8 text-muted-foreground">
            Buy and sell laptops, computers and LED TVs. We also stock accessories and spare parts,
            and offer repair work with a guarantee for your satisfaction. Visit us at Block No. 8,
            Computer Market, Khanewal — or call / WhatsApp for current stock and pricing.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {site.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent-gold-soft px-3 py-1.5 text-xs font-semibold text-foreground"
              >
                <ShieldCheck className="size-3.5 text-primary" />
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 accent-navy">
              <Computer className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Computers & laptops</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                New and used systems for home, study, shops and offices.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-cyan">
              <Tv className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">LED TVs</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Screen options in 32, 40, 55 and 85 inch sizes.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-gold">
              <HardDrive className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Accessories & spare parts</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Peripherals, components and parts for upgrades or repairs.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-navy">
              <Wrench className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Guaranteed repairs</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Laptop, PC and LED TV service with satisfaction-focused work.
              </p>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 text-sm hover:text-primary"
            >
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {site.address}
            </a>
            <div className="mt-4 flex flex-wrap gap-3">
              {site.phones.map((phone) => (
                <Button key={phone.number} asChild variant="outline">
                  <a href={phone.href}>
                    <Phone />
                    {phone.number}
                  </a>
                </Button>
              ))}
              <Button asChild>
                <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
