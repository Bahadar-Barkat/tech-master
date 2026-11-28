"use client";

import { useSite } from "@/components/site-provider";

type StoreMapProps = {
  className?: string;
};

/** Shows Tech Master’s real Google pin; click opens the same place in Google Maps. */
export function StoreMap({ className }: StoreMapProps) {
  const site = useSite();
  return (
    <a
      href={site.mapsHref}
      target="_blank"
      rel="noreferrer"
      className={`relative block overflow-hidden ${className ?? ""}`}
      aria-label={`Open ${site.name} on Google Maps — ${site.address}`}
    >
      <iframe
        title={`${site.name} location — ${site.address}`}
        src={site.mapsEmbedSrc}
        className="pointer-events-none h-full min-h-[320px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        tabIndex={-1}
        aria-hidden
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2.5 text-center text-[11px] font-semibold text-white sm:text-xs">
        Tap to open exact location on Google Maps
      </span>
    </a>
  );
}
