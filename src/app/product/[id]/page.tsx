import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categoryHref,
  categoryLabel,
  formatPkr,
  getProductById,
} from "@/lib/products";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description:
      product.description ||
      `Ask ${site.name} about ${product.name} — call or WhatsApp for price and availability.`,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const priceLabel = formatPkr(product.price);
  const categoryPath = categoryHref(product.category);
  const categoryName = categoryLabel(product.category);
  const whatsappMessage = encodeURIComponent(
    `Hi ${site.name}, I want to ask about: ${product.name}`,
  );

  return (
    <>
      <section className="border-b border-border bg-hero text-on-image">
        <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-4 sm:py-10 lg:px-8">
          <Link
            href={categoryPath}
            className="inline-flex items-center gap-2 text-sm font-semibold text-on-image/80 hover:text-accent-gold"
          >
            <ArrowLeft className="size-4" />
            Back to {categoryName}
          </Link>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-accent-gold">
            {categoryName}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            {product.name}
          </h1>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted shadow-card">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-4 sm:p-6"
            />
          </div>

          <div className="flex flex-col">
            <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
              <h2 className="font-display text-xl font-bold sm:text-2xl">Product details</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Name
                  </dt>
                  <dd className="mt-1 text-base font-semibold">{product.name}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Category
                  </dt>
                  <dd className="mt-1 font-semibold">{categoryName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Price
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-primary">
                    {priceLabel || "Call / WhatsApp for price"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Availability
                  </dt>
                  <dd className="mt-1 font-semibold">
                    {product.quantity > 0
                      ? `${product.quantity} in stock`
                      : "Ask the shop for current stock"}
                  </dd>
                </div>
                {product.description ? (
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      Description
                    </dt>
                    <dd className="mt-1 leading-7 text-muted-foreground">{product.description}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-5 rounded-2xl bg-accent-gold-soft px-4 py-3 text-sm font-medium leading-6 text-foreground">
                No online payment on this site. Call or WhatsApp the shop to confirm price,
                stock and visit timing.
              </p>
            </div>

            <div className="mt-5 rounded-3xl border border-border bg-footer p-5 text-footer-foreground sm:p-7">
              <h2 className="font-display text-xl font-bold">Contact to buy / enquire</h2>
              <p className="mt-2 text-sm text-footer-foreground/70">{site.address}</p>
              <div className="mt-5 grid gap-2.5">
                {site.phones.map((phone) => (
                  <Button
                    key={phone.number}
                    asChild
                    size="lg"
                    className="w-full justify-start bg-accent-gold text-footer hover:bg-accent-gold/90"
                  >
                    <a href={phone.href}>
                      <Phone />
                      {phone.number}
                      {"whatsapp" in phone && phone.whatsapp ? " · WhatsApp" : ""}
                    </a>
                  </Button>
                ))}
                <Button asChild size="lg" variant="contact" className="w-full justify-start">
                  <a
                    href={`${site.whatsappHref}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp about this product
                  </a>
                </Button>
                <Button asChild size="lg" variant="contact" className="w-full justify-start">
                  <a href={site.directionsHref} target="_blank" rel="noreferrer">
                    <MapPin />
                    Get directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
