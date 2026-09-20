import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ImageGallery } from "@/components/home/image-gallery";
import { ServicesPortfolio } from "@/components/home/services-portfolio";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [laptopProducts, pcProducts, accessoryProducts, spareProducts] = await Promise.all([
    getProductsByCategory("LAPTOPS"),
    getProductsByCategory("COMPUTERS"),
    getProductsByCategory("ACCESSORIES"),
    getProductsByCategory("SPARE_PARTS"),
  ]);

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-5.75rem)] overflow-hidden bg-foreground sm:min-h-[88vh]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-workstation.jpg"
            alt="Computer workstation with desktop, monitor and laptop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_40%] sm:object-center"
            style={{ objectFit: "cover", objectPosition: "50% 40%" }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-foreground from-[12%] via-foreground/80 to-foreground/55 sm:bg-gradient-to-r sm:from-foreground/92 sm:via-foreground/75 sm:to-foreground/35"
            aria-hidden
          />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100svh-5.75rem)] max-w-[1440px] flex-col justify-end px-4 pb-8 pt-10 sm:min-h-[88vh] sm:justify-center sm:px-4 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-20">
          <p className="mb-2.5 text-[10px] font-extrabold tracking-[0.2em] text-primary sm:mb-4 sm:text-xs sm:tracking-[0.28em]">
            ZEESHAN COMPUTERS
          </p>
          <h1 className="max-w-3xl font-display text-[1.7rem] font-bold leading-[1.12] text-on-image sm:text-5xl lg:text-7xl">
            Sales &amp; Service for Computers and Electronics
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-on-image-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
            Buy computers, laptops and LED/LCD displays — or get repair, spare parts and setup
            support at our store in Khanewal.
          </p>
          <div className="mt-5 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/shop">
                Explore Products
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="contact" className="w-full sm:w-auto">
              <Link href="/services">Repair Services</Link>
            </Button>
          </div>
          <p className="mt-5 flex items-start gap-2 text-xs font-medium text-on-image/80 sm:mt-8 sm:items-center sm:text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0" />
            <span>{site.address}</span>
          </p>
        </div>
      </section>

      <section id="laptops" className="scroll-mt-24 py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Laptops"
            title="Laptops"
            copy="Laptop options for work, study and everyday use. Swipe to see more — ask the store for current models and pricing."
          />
          <ImageGallery
            items={toGalleryItems(laptopProducts)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about laptop availability and pricing."
          />
        </div>
      </section>

      <section
        id="computers"
        className="scroll-mt-24 border-y border-border bg-foreground py-10 text-background sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
            Desktop PCs
          </p>
          <h2 className="max-w-2xl font-display text-2xl font-bold sm:text-3xl md:text-4xl">
            Desktop Computers
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-background/70 sm:mt-3 sm:text-base sm:leading-7">
            Complete desktop systems and PC towers for home, office and business.
          </p>
          <div className="mt-6 sm:mt-8">
            <ImageGallery
              items={toGalleryItems(pcProducts)}
              cta="Ask on WhatsApp"
              whatsappMessage="Hi Zeeshan Computers, I want to ask about desktop PC availability and pricing."
              dark
            />
          </div>
        </div>
      </section>

      <section id="accessories" className="scroll-mt-24 py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Accessories"
            title="Keyboards, Mice & More"
            copy="Input devices, audio and cables grouped together — essentials for any computer setup."
          />
          <ImageGallery
            items={toGalleryItems(accessoryProducts)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about computer accessories availability and pricing."
          />
        </div>
      </section>

      <section
        id="spare-parts"
        className="scroll-mt-24 border-y border-border bg-muted/45 py-10 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Spare parts"
            title="RAM, SSD, DVD & Components"
            copy="Hardware and spare parts for upgrades, builds and repairs — RAM, storage, optical drives and more."
          />
          <ImageGallery
            items={toGalleryItems(spareProducts)}
            cta="Ask on WhatsApp"
            whatsappMessage="Hi Zeeshan Computers, I want to ask about spare parts and components availability."
          />
        </div>
      </section>

      <section id="services-preview" className="scroll-mt-24 bg-accent-sky-soft py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Computer & Electronics Services"
            copy="Choose a service type below to see related workshop photos — repair, spare parts, tools and setup support."
          />
          <ServicesPortfolio />
        </div>
      </section>

      <section className="border-y border-border py-10 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-3 sm:gap-10 sm:px-4 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg shadow-hero sm:max-w-md">
            <Image
              src="/images/owner-m-zeeshan.jpg"
              alt={`${site.owner}, proprietor of ${site.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-top"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
              Meet the owner
            </p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">{site.owner}</h2>
            <p className="mt-2 text-sm font-semibold text-accent-blue">
              Proprietor · {site.name}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:mt-5 sm:text-base sm:leading-7">
              {site.name} sells computers, laptops, displays and accessories — and provides
              repair, spare parts and setup support for customers in Khanewal.
            </p>
            <div className="mt-6 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/about">
                  About the Store
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a href={site.phoneHref}>
                  <Phone />
                  Call {site.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-contact py-10 text-background sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-3 sm:gap-12 sm:px-4 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
              Visit or contact us
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
              Need a Product or a Repair?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-background/75 sm:mt-5 sm:text-lg sm:leading-8">
              Call us or tap the green WhatsApp button anytime for product availability, pricing,
              repair service, or spare parts support.
            </p>
            <div className="mt-6 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={site.phoneHref}>
                  <Phone />
                  Call Now
                </a>
              </Button>
              <Button asChild size="lg" variant="contact" className="w-full sm:w-auto">
                <a href={site.directionsHref} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get Directions
                </a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-background/55">
              Prefer chat? Use the WhatsApp button at the bottom right of the screen.
            </p>
          </div>
          <div className="rounded-lg border border-background/15 bg-background/5 p-5 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
              Visit Our Store
            </p>
            <h3 className="mt-3 font-display text-xl font-bold sm:mt-4 sm:text-2xl">{site.name}</h3>
            <address className="mt-5 space-y-3 not-italic text-sm text-background/80 sm:mt-6 sm:space-y-4 sm:text-base">
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="flex gap-3 transition hover:text-primary"
              >
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                {site.address}
              </a>
              <p className="flex gap-3">
                <Phone className="size-5 shrink-0 text-primary" />
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
            </address>
            <div className="mt-6 flex items-center gap-2 border-t border-background/15 pt-4 text-sm text-background/70 sm:mt-8 sm:pt-5">
              <CheckCircle2 className="size-4 shrink-0 text-accent-green" />
              Sales and repair under one roof
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm text-background/70">
              <ShieldCheck className="size-4 shrink-0 text-accent-green" />
              Direct support from {site.owner}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
