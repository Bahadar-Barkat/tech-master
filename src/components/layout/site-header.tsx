"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SiteSearch } from "@/components/layout/site-search";
import { useSite } from "@/components/site-provider";
import { navigation } from "@/lib/site";

function Brand({ compact = false }: { compact?: boolean }) {
  const site = useSite();
  return (
    <Link
      href="/"
      className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
      aria-label={`${site.name} home`}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-[11px] font-black text-accent-gold shadow-brand transition-transform group-hover:-rotate-2 sm:size-10 sm:text-xs">
        786
      </span>
      <span className="min-w-0 leading-none">
        <strong className="block truncate font-display text-[13px] tracking-tight sm:text-[15px]">
          Laptop House
        </strong>
        {!compact ? (
          <span className="text-[9px] font-bold tracking-[0.14em] text-muted-foreground sm:text-[10px]">
            786 COMPUTER · TVs · SERVICE
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const site = useSite();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <div className="bg-primary px-3 py-1.5 text-center text-[9px] font-semibold leading-snug tracking-[0.08em] text-primary-foreground sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.12em] md:text-xs">
        <span className="sm:hidden">LAPTOPS · PCs · LED TVs · PARTS · REPAIR</span>
        <span className="hidden sm:inline">
          LAPTOPS <span className="text-accent-gold">•</span> COMPUTERS{" "}
          <span className="text-accent-cyan">•</span> LED TVs 32–85{" "}
          <span className="text-accent-gold">•</span> ACCESSORIES &amp; PARTS{" "}
          <span className="text-accent-cyan">•</span> GUARANTEED REPAIR
        </span>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-2 px-3 sm:h-16 sm:gap-4 sm:px-4 lg:px-8">
          <Brand />
          <nav
            className="hidden flex-1 items-center justify-center gap-2 xl:flex"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link whitespace-nowrap"
                data-active={pathname === item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <SiteSearch />
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <a href={site.phoneHref}>
                <Phone />
                Call
              </a>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 xl:hidden sm:size-10"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="flex w-[min(92vw,22rem)] flex-col px-0">
                <SheetHeader className="border-b border-border px-4 pb-4 text-left">
                  <SheetTitle>
                    <Brand />
                  </SheetTitle>
                </SheetHeader>
                <nav
                  className="grid flex-1 gap-0.5 overflow-y-auto px-2 py-4"
                  aria-label="Mobile navigation"
                >
                  {navigation.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={`rounded-xl px-3 py-3.5 text-base font-semibold active:bg-muted ${
                          pathname === item.href ? "bg-muted text-foreground" : "hover:bg-muted"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="space-y-2 border-t border-border px-4 py-4">
                  <Button asChild className="w-full">
                    <a href={site.phoneHref}>
                      <Phone />
                      Call {site.phone}
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                      WhatsApp {site.whatsappNumber}
                    </a>
                  </Button>
                  <Button asChild variant="secondary" className="w-full">
                    <a href={site.phones[2].href}>Call {site.phones[2].number}</a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
