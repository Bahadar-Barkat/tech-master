"use client";

import { useState } from "react";
import { useSite } from "@/components/site-provider";

type Props = {
  posterUrl?: string;
};

export function OwnerIntroVideo({ posterUrl }: Props) {
  const site = useSite();
  const videoUrl = site.ownerIntroVideoUrl?.trim();
  const [aspect, setAspect] = useState<number | null>(null);

  if (!videoUrl) return null;

  const isPortrait = aspect != null && aspect < 0.9;
  const isSquare = aspect != null && aspect >= 0.9 && aspect <= 1.15;

  return (
    <section className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
      <div
        className={`mx-auto grid max-w-[1440px] gap-8 px-3 sm:px-4 lg:items-center lg:gap-12 lg:px-8 ${
          isPortrait
            ? "lg:grid-cols-[1fr_minmax(0,380px)]"
            : isSquare
              ? "lg:grid-cols-[1fr_minmax(0,520px)]"
              : "lg:grid-cols-[0.9fr_1.1fr]"
        }`}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Owner intro</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            {site.ownerIntroTitle}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            {site.ownerIntroSubtitle}
          </p>
        </div>
        <div
          className={`overflow-hidden rounded-3xl border border-border bg-black shadow-card ${
            isPortrait ? "mx-auto w-full max-w-[320px] sm:max-w-[380px]" : "w-full"
          }`}
          style={aspect ? { aspectRatio: `${aspect}` } : { aspectRatio: "16 / 9" }}
        >
          <video
            className="h-full w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster={posterUrl || undefined}
            src={videoUrl}
            onLoadedMetadata={(e) => {
              const el = e.currentTarget;
              if (el.videoWidth > 0 && el.videoHeight > 0) {
                setAspect(el.videoWidth / el.videoHeight);
              }
            }}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}
