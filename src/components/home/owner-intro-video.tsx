"use client";

import { useSite } from "@/components/site-provider";

type Props = {
  posterUrl?: string;
};

export function OwnerIntroVideo({ posterUrl }: Props) {
  const site = useSite();
  const videoUrl = site.ownerIntroVideoUrl?.trim();
  if (!videoUrl) return null;

  return (
    <section className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Owner intro</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            {site.ownerIntroTitle || "A message from the owner"}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            {site.ownerIntroSubtitle ||
              "Watch a short introduction to our store, products and repair service."}
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border bg-footer shadow-card">
          <video
            className="aspect-video w-full bg-black object-contain"
            controls
            playsInline
            preload="metadata"
            poster={posterUrl || undefined}
            src={videoUrl}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}
