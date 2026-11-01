"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSite } from "@/components/site-provider";

type Props = {
  posterUrl?: string;
};

export function OwnerIntroVideo({ posterUrl }: Props) {
  const site = useSite();
  const videoUrl = site.ownerIntroVideoUrl?.trim();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [aspect, setAspect] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.45),
      { threshold: [0, 0.45, 0.7] },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) {
      video.muted = muted;
      void video.play().catch(() => {
        // Browser may still block; user can tap play via controls.
      });
    } else {
      video.pause();
    }
  }, [inView, muted]);

  if (!videoUrl) return null;

  const isPortrait = aspect != null && aspect < 0.9;
  const isSquare = aspect != null && aspect >= 0.9 && aspect <= 1.15;

  return (
    <section
      ref={sectionRef}
      className="border-y border-border bg-card py-12 sm:py-16 lg:py-20"
    >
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
          className={`relative overflow-hidden rounded-3xl border border-border bg-black shadow-card ${
            isPortrait ? "mx-auto w-full max-w-[320px] sm:max-w-[380px]" : "w-full"
          }`}
          style={aspect ? { aspectRatio: `${aspect}` } : { aspectRatio: "16 / 9" }}
        >
          <video
            ref={videoRef}
            className="h-full w-full object-contain"
            controls
            playsInline
            muted={muted}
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
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="absolute bottom-14 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/85"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
            {muted ? "Tap for sound" : "Mute"}
          </button>
        </div>
      </div>
    </section>
  );
}
