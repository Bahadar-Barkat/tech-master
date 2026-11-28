"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Laptop & mobile repair you can trust",
  "Motherboard micro-soldering experts",
  "Xbox, PlayStation & GPU repair",
  "LCD, networking & CCTV support",
  "Windows install · home service available",
] as const;

type Props = {
  className?: string;
};

export function HeroTypewriter({ className }: Props) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = PHRASES[phraseIndex] ?? "";
    const typingMs = deleting ? 36 : 58;
    const pauseEndMs = 1600;
    const pauseStartMs = 420;

    if (!deleting && text === full) {
      const t = window.setTimeout(() => setDeleting(true), pauseEndMs);
      return () => window.clearTimeout(t);
    }

    if (deleting && text === "") {
      const t = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % PHRASES.length);
      }, pauseStartMs);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      const next = deleting
        ? full.slice(0, Math.max(0, text.length - 1))
        : full.slice(0, text.length + 1);
      setText(next);
    }, typingMs);

    return () => window.clearTimeout(t);
  }, [text, deleting, phraseIndex]);

  return (
    <p className={className} aria-live="polite">
      <span>{text}</span>
      <span
        className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] animate-pulse bg-white align-baseline"
        aria-hidden
      />
    </p>
  );
}
