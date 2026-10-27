import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { ServicesPortfolio } from "@/components/home/services-portfolio";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Repair & Software Services",
  description: `Laptop/PC/LED repair, Windows installation, drivers and software setup at ${site.name} in Khanewal.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Repair · Windows · Software"
        title="Hardware repair and software setup"
        copy="Guaranteed repairs plus Windows installation, drivers, office apps and software help. Contact us before you visit."
      />
      <section className="bg-accent-gold-soft py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ServicesPortfolio showPageLink={false} />
          <div className="mt-8 flex flex-wrap gap-3">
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
      </section>
    </>
  );
}
