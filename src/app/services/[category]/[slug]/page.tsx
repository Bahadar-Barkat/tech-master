import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSiteConfig } from "@/lib/cms";
import { findServiceItem, serviceItemHref, slugifyServiceName } from "@/lib/service-content";

type PageProps = {
  params: Promise<{ category: string; slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const site = await getSiteConfig();
  const found = findServiceItem(category, slug, site.serviceGalleries);
  if (!found) return { title: "Service" };
  return {
    title: found.item.name,
    description:
      found.item.description ||
      `${found.item.name} at ${site.name} — ${found.category.hint}`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { category, slug } = await params;
  const site = await getSiteConfig();
  const found = findServiceItem(category, slug, site.serviceGalleries);
  if (!found) notFound();

  const { category: cat, item } = found;
  const paragraphs = (item.description || "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const related = cat.images
    .filter((img) => (img.slug || slugifyServiceName(img.name)) !== slug)
    .slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-hero text-on-image">
        <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-4 sm:py-10 lg:px-8">
          <Link
            href={`/services?cat=${encodeURIComponent(cat.id)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-on-image/80 hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to {cat.label}
          </Link>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            {cat.label}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            {item.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-on-image-muted sm:text-base">
            {cat.hint}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted shadow-card">
            <Image
              src={item.image}
              alt={item.name}
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              unoptimized={item.image.includes("res.cloudinary.com")}
            />
          </div>

          <div className="flex flex-col">
            <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
              <h2 className="font-display text-xl font-bold sm:text-2xl">What you get</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Simple English overview — call for model-specific advice and pricing.
              </p>
              <div className="mt-5 space-y-4 text-sm leading-7 text-foreground sm:text-base">
                {paragraphs.length ? (
                  paragraphs.map((p) => (
                    <p key={p.slice(0, 48)} className="flex gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </p>
                  ))
                ) : (
                  <p>Ask the shop for details about this service.</p>
                )}
              </div>

              <ul className="mt-6 space-y-2 rounded-2xl bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
                <li>• Honest diagnosis before paid repair work</li>
                <li>• Clear update if parts are needed</li>
                <li>• Shop 240, Mobile Market, PWD Islamabad</li>
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href={site.phoneHref}>
                    <Phone />
                    Call {site.phone}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="border-t border-border bg-muted/30 py-10 sm:py-14">
          <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
            <h2 className="font-display text-xl font-bold sm:text-2xl">More in {cat.label}</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {related.map((rel) => {
                const relSlug = rel.slug || slugifyServiceName(rel.name);
                return (
                  <Link
                    key={relSlug}
                    href={serviceItemHref(cat.id, relSlug)}
                    className="product-card group overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        sizes="33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="px-3 py-2.5 text-sm font-semibold">{rel.name}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
