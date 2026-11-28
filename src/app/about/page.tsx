import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Home, MapPin, Phone, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name} — laptop, computer, phone/tablet and chip-level repair in PWD Islamabad.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Tech Master"
        title="Trusted repair workshop in PWD Islamabad."
        copy={`${site.name} — run by ${site.ownerName}. Laptop, computer, phone/tablet, chip-level repair, networking and IT solutions.`}
      />
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-8">
          <p className="text-lg leading-8 text-muted-foreground">
            From dead motherboards and water-damaged phones to LCD panels, consoles, graphic cards,
            networking and CCTV — we diagnose first, explain the fix, and charge fairly. Visit{" "}
            {site.address}, or ask about home service before you book.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {site.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-foreground"
              >
                <ShieldCheck className="size-3.5 text-primary" />
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 accent-navy">
              <Cpu className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Hardware & micro-soldering</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Laptops, desktops, motherboards, GPUs and board-level work with advanced tools.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-cyan">
              <Smartphone className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Mobile & displays</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Phone repair, water damage recovery, LCD/LED panels and screen work.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-gold">
              <Wrench className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Consoles · Network · CCTV</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Xbox, PlayStation, networking gear and CCTV install/service support.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 accent-navy">
              <Home className="size-6 text-primary" />
              <h2 className="mt-3 font-display text-xl font-bold">Home service available</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                On-site help when needed — confirm availability before you schedule a visit.
              </p>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="border-b border-border px-4 py-3 sm:px-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Official visiting card
              </p>
              <p className="mt-1 text-sm font-semibold">
                {site.ownerName} · {site.email} · {site.phone}
              </p>
            </div>
            <div className="relative aspect-[16/10] bg-muted">
              <Image
                src={site.cardSrc}
                alt={`${site.name} visiting card`}
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-contain p-2 sm:p-4"
              />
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
              <Button asChild>
                <a href={site.phoneHref}>
                  <Phone />
                  Call
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
