"use client";

import type { ReactNode } from "react";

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
 * Pause-on-hover only on real desktop pointers (not sticky mobile :hover).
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
        className={`marquee-track flex w-max flex-nowrap ${gapClassName} ${anim}`}
        style={{
          animationDuration: `${duration}s`,
          WebkitAnimationDuration: `${duration}s`,
        }}
      >
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`}>{children}</div>
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
