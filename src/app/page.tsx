import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, MessageCircle, Phone, Wrench } from "lucide-react";
import { HomeCategoryMarquee } from "@/components/home/home-category-marquee";
import { HomeProductMarquee } from "@/components/home/home-product-marquee";
import { HomeServicesMarquee } from "@/components/home/home-services-marquee";
import { HeroTypewriter } from "@/components/home/hero-typewriter";
import { TeamShowcase } from "@/components/home/team-showcase";
import { OwnerIntroVideo } from "@/components/home/owner-intro-video";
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
      {/* Full-bleed hero — sharp photo + clean black scrim (no pink wash) */}
      <section className="relative isolate min-h-[calc(100svh-7rem)] overflow-hidden text-white">
        <Image
          src="/images/tech-master/hero-bg.jpg"
          alt="Tech Master professional laptop repair lab"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1440px] items-end px-4 py-12 sm:items-center sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-extrabold tracking-[0.18em] text-white/80 sm:text-xs">
              {site.heroEyebrow}
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="block text-primary">Tech Master</span>
            </h1>
            <HeroTypewriter className="mt-4 min-h-[1.4em] font-display text-xl font-semibold leading-snug text-white sm:mt-5 sm:text-2xl lg:text-3xl" />
            <p className="mt-4 max-w-lg text-base leading-7 text-white/85 sm:mt-5 sm:text-lg sm:leading-8">
              {site.heroSubtitle}
            </p>
            <p className="mt-5 inline-flex rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white sm:text-[11px]">
              FREE CONSULTATION · HOME SERVICE AVAILABLE
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
              <Button asChild size="lg" className="w-full bg-primary text-white hover:bg-primary/90 sm:w-auto">
                <Link href="/services?cat=laptop">
                  <Wrench />
                  View services
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white bg-transparent text-white hover:bg-white hover:text-black sm:w-auto"
              >
                <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-6 flex items-start gap-2 text-sm text-white/80">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{site.address}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-3 py-6 sm:grid-cols-3 sm:gap-6 sm:px-4 sm:py-8 lg:px-8">
          {site.highlights.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm font-semibold leading-6 text-foreground">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Home = moving teaser; /services = full tabbed portfolio */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Moving service reel"
            title="What we fix — swipe the flow"
            copy="Cards keep moving on the home page. Open any card (or All services) for the full tabbed repair portfolio."
          />
        </div>
        <div className="mt-2 sm:mt-4">
          <HomeServicesMarquee />
        </div>
      </section>

      <section className="overflow-hidden border-y border-border bg-card py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Departments on the move"
            title="Shop lanes — opposite direction"
            copy="Quick jumps into laptops, PCs, parts and more. Full stock grids live on each department page."
          />
        </div>
        <div className="mt-2 sm:mt-4">
          <HomeCategoryMarquee />
        </div>
      </section>

      <section id="laptops" className="scroll-mt-24 overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Laptops · home preview"
            title="Laptop highlights in motion"
            copy="A moving teaser only — open the Laptops page for the full catalog grid, prices and stock."
          />
          <HomeProductMarquee
            items={toGalleryItems(laptops)}
            href="/laptops"
            ctaLabel="Open full laptop catalog"
            direction="left"
            duration={46}
          />
        </div>
      </section>

      <section
        id="computers"
        className="scroll-mt-24 overflow-hidden border-y border-border bg-footer py-12 text-footer-foreground sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Desktops · home preview"
            title="PC builds drifting the other way"
            copy="Home shows motion. The Computers page shows every system in a clear catalog grid."
          />
          <HomeProductMarquee
            items={toGalleryItems(computers)}
            href="/computers"
            ctaLabel="Open full PC catalog"
            direction="right"
            dark
            duration={50}
          />
        </div>
      </section>

      <section id="accessories" className="scroll-mt-24 overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Accessories · home preview"
            title="Essentials sliding past"
            copy="Peek here, shop the full accessory list on its own page."
          />
          <HomeProductMarquee
            items={toGalleryItems(accessories)}
            href="/accessories"
            ctaLabel="Open accessories catalog"
            direction="left"
            duration={38}
          />
        </div>
      </section>

      <section id="spare-parts" className="scroll-mt-24 overflow-hidden border-y border-border bg-muted/50 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            eyebrow="Spare parts · home preview"
            title="Parts reel — reverse scroll"
            copy="Home keeps it moving. Spare Parts page is the full inventory grid."
          />
          <HomeProductMarquee
            items={toGalleryItems(spareParts)}
            href="/spare-parts"
            ctaLabel="Open spare parts catalog"
            direction="right"
            duration={52}
          />
        </div>
      </section>

      <section className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Visit the shop</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Find {site.name} in PWD Islamabad.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">{site.address}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a href={site.directionsHref} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get directions
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <StoreMap className="h-[300px] w-full sm:h-[390px]" />
          </div>
        </div>
      </section>

      <TeamShowcase members={team} />

      <OwnerIntroVideo posterUrl={team.find((m) => m.isOwner)?.image || team[0]?.image} />

      <section className="bg-contact py-12 text-footer-foreground sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-3 sm:px-4 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Hardware or software issue?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Call or WhatsApp {site.name} today.
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <Button asChild size="lg" className="w-full bg-primary text-white hover:bg-primary/90 md:w-auto">
              <a href={site.phoneHref}>
                <Phone />
                Call
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white bg-transparent text-white hover:bg-white hover:text-black md:w-auto"
            >
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
