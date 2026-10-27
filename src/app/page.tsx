import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Phone, Wrench } from "lucide-react";
import { CategoryRail } from "@/components/home/category-rail";
import { ImageGallery } from "@/components/home/image-gallery";
import { TeamShowcase } from "@/components/home/team-showcase";
import { TelevisionRange } from "@/components/home/television-range";
import { StoreMap } from "@/components/contact/store-map";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { getSiteConfig, getTeamMembers } from "@/lib/cms";
import { getProductsByCategory, toGalleryItems } from "@/lib/products";

export default async function HomePage() {
  const [computers, laptops, accessories, spareParts, site, team] = await Promise.all([
    getProductsByCategory("COMPUTERS"),
    getProductsByCategory("LAPTOPS"),
    getProductsByCategory("ACCESSORIES"),
    getProductsByCategory("SPARE_PARTS"),
    getSiteConfig(),
    getTeamMembers(),
  ]);

  return (
    <>
      {/* Brand-first hero — text + mosaic centered for desktop first viewport */}
      <section className="bg-hero text-on-image">
        <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-[1440px] items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-16">
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-accent-gold px-3 py-1.5 text-[11px] font-extrabold tracking-[0.14em] text-footer sm:text-xs">
              {site.heroEyebrow}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="block text-accent-gold">786</span>
              <span className="block">{site.heroTitle}</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-on-image-muted sm:mt-6 sm:text-lg sm:leading-8">
              {site.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="w-full bg-accent-gold text-footer hover:bg-accent-gold/90 sm:w-auto"
              >
                <Link href="/shop">
                  Browse the shop
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="contact" className="w-full sm:w-auto">
                <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp {site.whatsappNumber}
                </a>
              </Button>
            </div>
            <p className="mt-6 flex items-start gap-2 text-sm text-on-image/75">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-gold" />
              <span>{site.address}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:gap-4">
            {site.heroTiles.map((tile) => (
              <div
                key={tile.label}
                className={`relative overflow-hidden rounded-2xl border border-on-image/15 bg-footer/50 ${
                  tile.wide ? "col-span-2 aspect-[16/10] sm:aspect-[2/1]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  priority={tile.wide}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-contain p-2 sm:p-3"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-footer/85 to-transparent" />
                <span className="absolute bottom-3 left-3 font-display text-sm font-bold text-on-image">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip from shop card */}
      <section className="border-b border-border bg-accent-gold-soft">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-3 py-6 sm:grid-cols-3 sm:gap-6 sm:px-4 sm:py-8 lg:px-8">
          {site.highlights.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm font-semibold leading-6 text-foreground">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Shop departments"
            title="What do you need today?"
            copy="Browse a department, then call or WhatsApp for live stock and prices. Products below update from the admin panel."
          />
          <CategoryRail />
        </div>
      </section>

      <section id="laptops" className="scroll-mt-24 border-y border-border bg-card py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Laptops"
            title="New & used laptops"
            copy="Work, study and everyday models. Admin-managed catalog — ask for current specs and pricing."
          />
          <ImageGallery items={toGalleryItems(laptops)} cta="Call about laptops" />
        </div>
      </section>

      <div id="displays" className="scroll-mt-24">
        <TelevisionRange />
      </div>

      <section
        id="computers"
        className="scroll-mt-24 border-y border-border bg-footer py-12 text-footer-foreground sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Desktop PCs"
            title="Desktop computers & systems"
            copy="Complete desktop setups, towers and office systems."
          />
          <ImageGallery items={toGalleryItems(computers)} dark cta="Call about desktops" />
        </div>
      </section>

      <section id="accessories" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Accessories"
            title="Keyboards, mice & everyday essentials"
            copy="Input devices, audio, cables and useful add-ons for any setup."
          />
          <ImageGallery items={toGalleryItems(accessories)} cta="Call about accessories" />
        </div>
      </section>

      <section id="spare-parts" className="scroll-mt-24 border-y border-border bg-muted/50 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Spare parts"
            title="Parts for repairs and upgrades"
            copy="RAM, storage, boards and laptop parts. Ask about compatibility before you buy."
          />
          <ImageGallery items={toGalleryItems(spareParts)} cta="Call about spare parts" />
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Repair · Windows · Software"
            title="Not only sales — full shop services"
            copy="Hardware repair, Windows installation, drivers and software setup. Guaranteed work with satisfaction focus."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {site.serviceCards.map((item) => (
              <Link
                key={`${item.title}-${item.image}`}
                href={item.href}
                className="product-card group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                    unoptimized={item.image.includes("res.cloudinary.com")}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold sm:text-lg">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Ask about this →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/services">
                <Wrench />
                Open all services
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp {site.whatsappNumber}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Visit the shop</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Find {site.name} in Khanewal.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">{site.address}</p>
            <div className="mt-5 space-y-2 text-sm font-semibold">
              {site.phones.map((phone) => (
                <a key={phone.number} href={phone.href} className="flex items-center gap-2 hover:text-primary">
                  <Phone className="size-4 text-accent-gold" />
                  {phone.number}
                  {"whatsapp" in phone && phone.whatsapp ? (
                    <span className="rounded bg-accent-gold-soft px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      WhatsApp
                    </span>
                  ) : null}
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a href={site.directionsHref} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get directions
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact page</Link>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <StoreMap className="h-[300px] w-full sm:h-[390px]" />
          </div>
        </div>
      </section>

      <TeamShowcase members={team} />

      <section className="bg-contact py-12 text-footer-foreground sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-3 sm:px-4 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-gold">
              Ready to buy or repair?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Call or WhatsApp {site.name} today.
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <Button
              asChild
              size="lg"
              className="w-full bg-accent-gold text-footer hover:bg-accent-gold/90 md:w-auto"
            >
              <a href={site.phoneHref}>
                <Phone />
                Call {site.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="contact" className="w-full md:w-auto">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
