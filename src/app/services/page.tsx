import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ServicesPortfolio } from "@/components/home/services-portfolio";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Desktop repair, laptop service, LED/LCD support, spare parts and setup at Zeeshan Computers, Khanewal.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Computer & Electronics Services"
        copy="Click a service type to see related workshop photos — repair work, spare parts, tools and setup support."
      />
      <section className="bg-accent-sky-soft py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
          <ServicesPortfolio showPageLink={false} />
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <a href={site.phoneHref}>
                <Phone />
                Call for Service
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Visit / Contact</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
