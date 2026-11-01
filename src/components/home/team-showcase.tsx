"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CmsTeamMember } from "@/lib/site-config";

function findOwnerIndex(members: readonly CmsTeamMember[]) {
  const flagged = members.findIndex((m) => m.isOwner);
  if (flagged >= 0) return flagged;
  // Fallback if admin forgot the Owner checkbox
  return members.findIndex(
    (m) => /\bowner\b/i.test(m.name) || /\bowner\b/i.test(m.role),
  );
}

/** Always place owner in the geometric center; remaining members split left/right. */
function orderedWithOwnerCenter(members: readonly CmsTeamMember[]) {
  if (members.length <= 1) return [...members];
  const ownerIndex = findOwnerIndex(members);
  if (ownerIndex < 0) return [...members];
  const owner = members[ownerIndex]!;
  const others = members.filter((_, i) => i !== ownerIndex);
  const mid = Math.floor(others.length / 2);
  return [...others.slice(0, mid), owner, ...others.slice(mid)];
}

type Props = {
  members: CmsTeamMember[];
};

/** 3D coverflow — buttons + scroll/swipe. Images object-contain for safe admin uploads. */
export function TeamShowcase({ members: input }: Props) {
  const members = orderedWithOwnerCenter(input);
  const ownerPos = Math.max(0, members.findIndex((m) => m.isOwner));
  const [active, setActive] = useState(ownerPos);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wheelLock = useRef(false);

  useEffect(() => {
    setActive(ownerPos);
  }, [ownerPos]);

  const go = useCallback(
    (dir: -1 | 1) => {
      setActive((current) => (current + dir + members.length) % members.length);
    },
    [members.length],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || members.length < 2) return;

    const onWheel = (event: WheelEvent) => {
      const dominant =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(dominant) < 18 || wheelLock.current) return;
      event.preventDefault();
      wheelLock.current = true;
      go(dominant > 0 ? 1 : -1);
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 380);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartX.current = event.changedTouches[0]?.clientX ?? null;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartX.current == null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = touchStartX.current - endX;
      touchStartX.current = null;
      if (Math.abs(delta) < 40) return;
      go(delta > 0 ? 1 : -1);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
    };
  }, [go, members.length]);

  if (members.length === 0) return null;
  const current = members[active]!;

  return (
    <section className="overflow-hidden border-t border-border bg-footer py-12 text-footer-foreground sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
        <div className="mb-6 max-w-2xl sm:mb-8">
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-accent-gold sm:text-xs">
            Our team
          </p>
          <h2 className="font-display text-2xl font-bold leading-tight text-footer-foreground sm:text-3xl md:text-4xl">
            Meet the people behind the shop
          </h2>
          <p className="mt-2 text-sm leading-6 text-footer-foreground/70 sm:mt-3 sm:text-base sm:leading-7">
            Owner in the center. Use the arrows, or scroll / swipe to browse the team.
          </p>
        </div>

        <div
          ref={stageRef}
          className="relative mx-auto flex h-[22rem] touch-pan-y items-center justify-center sm:h-[26rem] lg:h-[28rem]"
          style={{ perspective: "1200px" }}
        >
          <div className="relative h-full w-full max-w-4xl" style={{ transformStyle: "preserve-3d" }}>
            {members.map((member, index) => {
              const offset = index - active;
              const abs = Math.abs(offset);
              const isActive = offset === 0;
              const clamped = Math.max(-2, Math.min(2, offset));

              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`${member.name}, ${member.role}`}
                  aria-pressed={isActive}
                  className="absolute left-1/2 top-1/2 w-[11.5rem] origin-center cursor-pointer border-0 bg-transparent p-0 sm:w-[14rem] lg:w-[15.5rem]"
                  style={{
                    transform: `
                      translate(-50%, -50%)
                      translateX(${clamped * 7.5}rem)
                      translateZ(${isActive ? 80 : -abs * 90}px)
                      rotateY(${clamped * -28}deg)
                      scale(${isActive ? 1 : 0.82 - abs * 0.04})
                    `,
                    zIndex: 20 - abs,
                    opacity: abs > 2 ? 0 : 1 - abs * 0.18,
                    transition:
                      "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                    pointerEvents: abs > 2 ? "none" : "auto",
                  }}
                >
                  <div
                    className={`overflow-hidden rounded-2xl border ${
                      isActive
                        ? "border-accent-gold shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-2 ring-accent-gold/50"
                        : "border-footer-foreground/15 shadow-lg"
                    } bg-[#0b1528]`}
                  >
                    <div className="relative aspect-[3/4] bg-[#101c33]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 46vw, 240px"
                        className="object-contain p-2"
                        unoptimized={member.image.includes("res.cloudinary.com")}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-footer via-footer/80 to-transparent px-3 pb-3 pt-12">
                        {member.isOwner ? (
                          <span className="mb-1 inline-block rounded bg-accent-gold px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-footer">
                            OWNER
                          </span>
                        ) : null}
                        <p className="font-display text-sm font-bold text-on-image sm:text-base">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-on-image-muted sm:text-xs">{member.role}</p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="text-center">
            <p className="font-display text-xl font-bold sm:text-2xl">{current.name}</p>
            <p className="mt-1 text-sm text-footer-foreground/70">{current.role}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="contact"
              size="icon"
              className="size-10 rounded-full"
              onClick={() => go(-1)}
              aria-label="Previous team member"
            >
              <ChevronLeft className="size-5" />
            </Button>
            <div className="flex gap-1.5">
              {members.map((member, index) => (
                <button
                  key={`dot-${member.id}`}
                  type="button"
                  aria-label={`Show ${member.name}`}
                  onClick={() => setActive(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === active ? "w-6 bg-accent-gold" : "w-2 bg-footer-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="contact"
              size="icon"
              className="size-10 rounded-full"
              onClick={() => go(1)}
              aria-label="Next team member"
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>
          <p className="text-xs text-footer-foreground/45">Scroll, swipe, or use arrows</p>
        </div>
      </div>
    </section>
  );
}
