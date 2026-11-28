"use client";

import Image from "next/image";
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
      className="group flex min-w-0 items-center"
      aria-label={`${site.name} home`}
    >
      <span
        className={`relative block ${
          compact ? "h-8 w-[8.5rem]" : "h-8 w-[8.75rem] xs:w-[9.5rem] sm:h-10 sm:w-[13rem]"
        }`}
      >
        <Image
          src={site.logoSrc}
          alt={`${site.name} logo`}
          fill
          priority
          sizes="220px"
          className="object-contain object-left"
        />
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
        <span className="sm:hidden">Laptop · Computer · Phone · Tablet · Fix</span>
        <span className="hidden sm:inline">
          Laptop · Computers · Smartphone · Tablet · Fix — Chip-level repair · Networking · IT
          Solutions
        </span>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-primary bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-2 px-3 sm:h-16 sm:gap-6 sm:px-4 lg:gap-10 lg:px-8">
          <div className="min-w-0 shrink overflow-hidden pr-1 sm:shrink-0 sm:pr-4 lg:pr-6">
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
          <div className="relative ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1.5">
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
