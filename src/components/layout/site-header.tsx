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
      {/* Matches shop sign: angled red TECH box + MASTER */}
      <span className="flex min-w-0 items-baseline gap-1.5 leading-none">
        <span className="inline-block -skew-x-12 bg-primary px-2 py-1.5 sm:px-2.5">
          <span className="block skew-x-12 font-display text-[11px] font-black tracking-wide text-primary-foreground sm:text-xs">
            TECH
          </span>
        </span>
        <span className="min-w-0">
          <strong className="block font-display text-[15px] font-extrabold tracking-tight text-foreground sm:text-lg">
            MASTER
          </strong>
          {!compact ? (
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.16em] text-primary sm:text-[10px]">
              Repairing Lab
            </span>
          ) : null}
        </span>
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
      <div className="border-b border-primary/20 bg-primary px-3 py-1.5 text-center text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground sm:px-4 sm:text-[10px]">
        <span className="sm:hidden">Laptop · Mobile · LCD · Console · CCTV</span>
        <span className="hidden sm:inline">
          We can fix — Laptop · Mobile · Desktop · LCD · Xbox/PS · GPU · Networking · CCTV · Home
          Service
        </span>
      </div>
      <header className="sticky top-0 z-40 border-b-2 border-primary bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-3 sm:h-16 sm:gap-6 sm:px-4 lg:gap-10 lg:px-8">
          <div className="shrink-0 pr-2 sm:pr-4 lg:pr-6">
            <Brand />
          </div>
          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-1.5 xl:flex xl:pl-4"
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
                          pathname === item.href
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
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
                      Call
                    </a>
                  </Button>
                  <SheetClose asChild>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/contact">Contact details</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
