import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHeading } from "@/components/ui/section";
import { getProductsByCategory, formatPkr } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "LED & LCD Displays",
  description: "LED and LCD displays in practical screen sizes at Zeeshan Computers, Khanewal.",
};

function whatsappUrl(text: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

export default async function DisplaysPage() {
  const products = await getProductsByCategory("DISPLAYS");

  return (
    <>
      <PageHero
        eyebrow="LED & LCD"
        title="LED & LCD Displays"
        copy="Choose a screen below. Tap Check Availability to ask on WhatsApp."
      />
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
          <SectionHeading
            title="Available Displays"
            copy="Images always fit inside the card. Tap Check Availability for current stock."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((item) => (
              <article
                key={item.id}
                className="product-card flex flex-col overflow-hidden rounded-lg border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted/60">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold text-accent-purple">LED & LCD</p>
                  <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{item.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {item.description ||
                      "Ask the store for current availability and pricing."}
                  </p>
                  {item.price > 0 ? (
                    <p className="mt-2 text-lg font-bold">{formatPkr(item.price)}</p>
                  ) : null}
                  {item.quantity > 0 ? (
                    <p className="mt-2 text-sm font-semibold text-accent-blue">
                      Qty available: {item.quantity}
                    </p>
                  ) : null}
                  <Button asChild className="mt-5 w-full">
                    <a
                      href={whatsappUrl(
                        `Hi Zeeshan Computers, I want to check availability for ${item.name}.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Check Availability
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
