"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useSite } from "@/components/site-provider";

/** Mobile-only Call + Contact shortcuts (WhatsApp stays as floating icon). */
export function MobileActionBar() {
  const pathname = usePathname();
  const site = useSite();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex w-full max-w-lg gap-2">
        <a
          href={site.phoneHref}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-brand active:opacity-90"
        >
          <Phone className="size-4" />
          Call
        </a>
        <Link
          href="/contact"
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-card text-sm font-bold text-foreground active:opacity-90"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}
