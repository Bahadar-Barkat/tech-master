import type { Metadata } from "next";
import { ServicesPortfolio } from "@/components/home/services-portfolio";
import { PageHero } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Repair & Software Services",
  description: `Laptop, mobile and PC hardware repair plus Windows installation and software setup at ${site.name}, PWD Islamabad.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Google + WhatsApp services · Shop 240"
        title="Everything we repair under one roof"
        copy="Pick a department on the left — photos and details update on the right. Laptop, mobile, desktop, micro-soldering, LCD, consoles, GPU, networking, CCTV, Windows and home service."
      />
      <section className="bg-white py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <ServicesPortfolio showPageLink={false} layout="sidebar" />
        </div>
      </section>
    </>
  );
}
