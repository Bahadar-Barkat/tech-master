"use client";

import type { ReactNode } from "react";

type MarqueeRailProps = {
  children: ReactNode;
  /** left = content moves left-to-right feel (track translates left). right = opposite. */
  direction?: "left" | "right";
  /** Animation duration in seconds — longer = slower. */
  duration?: number;
  className?: string;
  gapClassName?: string;
};

/**
 * Infinite horizontal marquee for home teasers.
 * Duplicates children for a seamless loop; pauses on hover / reduced motion.
 */
export function MarqueeRail({
  children,
  direction = "left",
  duration = 42,
  className = "",
  gapClassName = "gap-3 sm:gap-4",
}: MarqueeRailProps) {
  const anim = direction === "right" ? "animate-marquee-right" : "animate-marquee-left";

  return (
    <div className={`marquee-mask relative overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max ${gapClassName} ${anim}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className={`flex shrink-0 ${gapClassName}`}>{children}</div>
        <div className={`flex shrink-0 ${gapClassName}`} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
