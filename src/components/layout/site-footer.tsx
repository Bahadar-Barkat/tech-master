"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "@/components/site-provider";
import { navigation } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();
  const site = useSite();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-footer py-10 text-footer-foreground sm:py-12">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-8">
        <div className="grid gap-8 border-b border-footer-foreground/15 pb-8 sm:gap-10 sm:pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link href="/" className="group flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-gold font-display text-sm font-black text-footer">
                786
              </span>
              <span className="leading-none">
                <strong className="block font-display text-[15px] tracking-tight">Laptop House</strong>
                <span className="text-[10px] font-bold tracking-[0.16em] text-accent-cyan">
                  786 COMPUTER · TVs · SERVICE
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-footer-foreground/65">{site.tagline}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold">Quick Links</h3>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-0.5 text-sm text-footer-foreground/60 hover:text-accent-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Contact</h3>
            <div className="mt-4 space-y-2 text-sm text-footer-foreground/65">
              {site.phones.map((phone) => (
                <a key={phone.number} href={phone.href} className="block hover:text-accent-gold">
                  {phone.number}
                </a>
              ))}
              <Link href="/contact" className="block font-semibold text-accent-gold hover:underline">
                Contact page
              </Link>
            </div>
            <p className="mt-3 text-sm leading-6 text-footer-foreground/65">{site.address}</p>
          </div>
        </div>
        <p className="pt-5 text-xs text-footer-foreground/45 sm:pt-6">
          © {new Date().getFullYear()} {site.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
