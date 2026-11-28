"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

type MarqueeRailProps = {
  children: ReactNode;
  /** left = track moves left; right = opposite direction. */
  direction?: "left" | "right";
  /** Animation duration in seconds — longer = slower. */
  duration?: number;
  className?: string;
  gapClassName?: string;
};

function readTranslateX(el: HTMLElement) {
  const transform = window.getComputedStyle(el).transform;
  if (!transform || transform === "none") return 0;
  try {
    return new DOMMatrixReadOnly(transform).m41;
  } catch {
    return 0;
  }
}

/**
 * Infinite horizontal marquee for home teasers.
 * Touch pauses; release resumes immediately from the same spot & direction.
 */
export function MarqueeRail({
  children,
  direction = "left",
  duration = 42,
  className = "",
  gapClassName = "gap-3 sm:gap-4",
}: MarqueeRailProps) {
  const maskRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const offsetRef = useRef(0);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startOffset: number;
  } | null>(null);

  const applyOffset = useCallback((x: number) => {
    const track = trackRef.current;
    if (!track) return;

    const loopWidth = track.scrollWidth / 2;
    let next = x;
    if (loopWidth > 0) {
      while (next <= -loopWidth) next += loopWidth;
      while (next > 0) next -= loopWidth;
    }

    offsetRef.current = next;
    track.style.transform = `translate3d(${next}px, 0, 0)`;
  }, []);

  const enterManual = useCallback(() => {
    const track = trackRef.current;
    const mask = maskRef.current;
    if (!track || !mask) return;

    if (!track.classList.contains("marquee-track--manual")) {
      const x = readTranslateX(track);
      offsetRef.current = x;
      track.classList.add("marquee-track--manual");
      mask.classList.add("marquee-mask--manual");
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  }, []);

  /** Resume auto-move right away from the frozen offset, same direction. */
  const resumeFromHere = useCallback(() => {
    const track = trackRef.current;
    const mask = maskRef.current;
    if (!track || !mask) return;
    if (!track.classList.contains("marquee-track--manual")) return;

    const loopWidth = track.scrollWidth / 2;
    const offset = offsetRef.current;
    let progress = 0;

    if (loopWidth > 0) {
      if (direction === "right") {
        // keyframes: -50% → 0
        progress = (offset + loopWidth) / loopWidth;
      } else {
        // keyframes: 0 → -50%
        progress = -offset / loopWidth;
      }
      progress = ((progress % 1) + 1) % 1;
    }

    const delaySec = -(progress * duration);
    track.style.setProperty("--marquee-delay", `${delaySec}s`);
    track.style.transform = "";
    track.classList.remove("marquee-track--manual");
    mask.classList.remove("marquee-mask--manual");

    // Restart keyframes so negative delay seeks to the exact spot
    track.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
  }, [direction, duration]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    enterManual();

    const mask = maskRef.current;
    if (!mask) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
    };
    mask.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > 5) {
      suppressClickRef.current = true;
    }
    applyOffset(drag.startOffset + dx);
  };

  const endPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const mask = maskRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (mask?.hasPointerCapture(event.pointerId)) {
      mask.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    resumeFromHere();
  };

  useEffect(() => {
    const mask = maskRef.current;
    if (!mask) return;

    const onClickCapture = (event: MouseEvent) => {
      if (!suppressClickRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    };

    mask.addEventListener("click", onClickCapture, true);
    return () => mask.removeEventListener("click", onClickCapture, true);
  }, []);

  return (
    <div
      ref={maskRef}
      className={`marquee-mask relative overflow-hidden ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
    >
      <div
        ref={trackRef}
        className={`marquee-track ${gapClassName} ${
          direction === "right" ? "marquee-dir-right" : ""
        }`}
        style={
          {
            ["--marquee-duration"]: `${duration}s`,
            ["--marquee-delay"]: "0s",
          } as CSSProperties
        }
      >
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`}>{children}</div>
        <div className={`flex shrink-0 flex-nowrap ${gapClassName}`} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
