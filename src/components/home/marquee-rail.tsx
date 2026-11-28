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

const RESUME_DELAY_MS = 2000;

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
 * Tap/drag pauses auto-move and lets the user scrub; idle resumes animation.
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
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressClickRef = useRef(false);
  const offsetRef = useRef(0);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startOffset: number;
  } | null>(null);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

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

    clearResumeTimer();

    if (!track.classList.contains("marquee-track--manual")) {
      const x = readTranslateX(track);
      offsetRef.current = x;
      track.classList.add("marquee-track--manual");
      mask.classList.add("marquee-mask--manual");
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  }, [clearResumeTimer]);

  const exitManual = useCallback(() => {
    const track = trackRef.current;
    const mask = maskRef.current;
    if (!track || !mask) return;

    track.classList.remove("marquee-track--manual");
    mask.classList.remove("marquee-mask--manual");
    track.style.transform = "";
    offsetRef.current = 0;
  }, []);

  const scheduleResume = useCallback(() => {
    clearResumeTimer();
    resumeTimerRef.current = setTimeout(() => {
      exitManual();
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }, [clearResumeTimer, exitManual]);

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
    scheduleResume();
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
    return () => {
      mask.removeEventListener("click", onClickCapture, true);
      clearResumeTimer();
    };
  }, [clearResumeTimer]);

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
