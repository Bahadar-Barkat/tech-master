import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SectionHeading({
  eyebrow,
  title,
  copy,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-6 max-w-2xl sm:mb-8">
      {eyebrow ? (
        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-2xl font-bold leading-tight sm:text-3xl md:text-4xl ${
          dark ? "text-footer-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={`mt-2 text-sm leading-6 sm:mt-3 sm:text-base sm:leading-7 ${
            dark ? "text-footer-foreground/70" : "text-muted-foreground"
          }`}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}


export function ActionLink({
  href,
  children = "View Details",
}: {
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <Button asChild variant="link" className="h-auto justify-start p-0 font-bold">
      <Link href={href}>
        {children}
        <ArrowRight />
      </Link>
    </Button>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="border-b border-border bg-hero text-on-image">
      <div className="mx-auto max-w-[1440px] px-3 py-10 sm:px-4 sm:py-14 lg:px-8 lg:py-20">
        <p className="mb-2 inline-flex rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold tracking-[0.16em] text-white sm:mb-3 sm:text-xs sm:tracking-[0.18em]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-on-image-muted sm:mt-4 sm:text-base sm:leading-7 md:text-lg">
          {copy}
        </p>
      </div>
    </section>
  );
}

