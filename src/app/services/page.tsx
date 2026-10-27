import type { Metadata } from "next";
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
        copy="Guaranteed repairs plus Windows installation, drivers, office apps and software help. Call or WhatsApp before you visit."
      />
      <section className="bg-accent-gold-soft py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ServicesPortfolio showPageLink={false} />
          <div className="mt-8 flex flex-wrap gap-3">
            {site.phones.map((phone) => (
              <Button key={phone.number} asChild>
                <a href={phone.href}>
                  <Phone />
                  {phone.number}
                </a>
              </Button>
            ))}
            <Button asChild variant="outline">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp {site.whatsappNumber}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
