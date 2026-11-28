"use client";

import type { CSSProperties, ReactNode } from "react";

type MarqueeRailProps = {
  children: ReactNode;
  /** left = track moves left; right = opposite direction. */
  direction?: "left" | "right";
  /** Animation duration in seconds — longer = slower. */
  duration?: number;
  className?: string;
  gapClassName?: string;
};

/**
 * Infinite horizontal marquee for home teasers.
 * Duplicates children for a seamless loop.
 * CSS animation (not hover-gated) so real mobile keeps moving.
 */
export function MarqueeRail({
  children,
  direction = "left",
  duration = 42,
  className = "",
  gapClassName = "gap-3 sm:gap-4",
}: MarqueeRailProps) {
  return (
    <div className={`marquee-mask relative overflow-hidden ${className}`}>
      <div
        className={`marquee-track ${gapClassName} ${
          direction === "right" ? "marquee-dir-right" : ""
        }`}
        style={{ ["--marquee-duration"]: `${duration}s` } as CSSProperties}
      >
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`}>{children}</div>
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
