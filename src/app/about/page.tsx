import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Home, MapPin, Phone, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name} — laptop, mobile, LCD, console, networking and CCTV repair in PWD Islamabad.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Tech Master"
        title="Trusted repair workshop in PWD Islamabad."
        copy={`${site.name} covers laptop, mobile, desktop, LCD, Xbox/PlayStation, GPU, networking and CCTV — with advanced micro-soldering and home service.`}
      />
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-8">
          <p className="text-lg leading-8 text-muted-foreground">
            From dead motherboards and water-damaged phones to LCD panels, consoles, graphic cards,
            networking and CCTV — we diagnose first, explain the fix, and charge fairly. Visit Shop
            240, Mobile Market, PWD Sector C, or ask about home service before you book.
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
