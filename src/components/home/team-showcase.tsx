"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CmsTeamMember } from "@/lib/site-config";

type Props = {
  members: CmsTeamMember[];
};

function withOwnerCentered(members: readonly CmsTeamMember[]) {
  if (members.length <= 1) return [...members];
  const ownerIndex = members.findIndex((m) => m.isOwner);
  if (ownerIndex < 0) return [...members];
  const owner = members[ownerIndex]!;
  const others = members.filter((_, i) => i !== ownerIndex);
  const mid = Math.floor(others.length / 2);
  return [...others.slice(0, mid), owner, ...others.slice(mid)];
}

/**
 * Compact horizontal carousel — owner starts centered; L/R scroll for more members.
 */
export function TeamShowcase({ members }: Props) {
  const ordered = withOwnerCentered(members);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const ownerRef = useRef<HTMLLIElement>(null);

  const centerOwner = useCallback(() => {
    const scroller = scrollerRef.current;
    const ownerEl = ownerRef.current;
    if (!scroller || !ownerEl) return;
    const left =
      ownerEl.offsetLeft - scroller.clientWidth / 2 + ownerEl.offsetWidth / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: "auto" });
  }, []);

  useEffect(() => {
    centerOwner();
    const onResize = () => centerOwner();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [centerOwner, ordered.length]);

  const scrollByCard = useCallback((dir: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector("li");
    const amount = (card?.clientWidth ?? 260) + 12;
    scroller.scrollBy({ left: dir * amount, behavior: "smooth" });
  }, []);

  if (ordered.length === 0) return null;

  return (
    <section className="border-t border-border bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary sm:text-xs">
              Repairing Lab team
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Meet the bench crew
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Owner stays in the middle — swipe or use arrows for more.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 rounded-full border-primary/30"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous team member"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 rounded-full border-primary/30"
              onClick={() => scrollByCard(1)}
              aria-label="Next team member"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <ul
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 scrollbar-thin"
        >
          {ordered.map((member) => (
            <li
              key={member.id}
              ref={member.isOwner ? ownerRef : undefined}
              className="w-[min(78vw,17.5rem)] shrink-0 snap-center sm:w-[16.5rem]"
            >
              <article
                className={`flex h-full items-center gap-3 rounded-xl border bg-white px-3 py-3 shadow-sm transition ${
                  member.isOwner
                    ? "border-primary/50 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/35"
                }`}
              >
                <div
                  className={`relative size-14 shrink-0 overflow-hidden rounded-full sm:size-16 ${
                    member.isOwner ? "ring-2 ring-primary" : "ring-2 ring-primary/20"
                  }`}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                    unoptimized={member.image.includes("res.cloudinary.com")}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="truncate font-display text-base font-bold text-foreground">
                      {member.name}
                    </h3>
                    {member.isOwner ? (
                      <span className="rounded bg-primary px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-primary-foreground">
                        OWNER
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
                    {member.role}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
