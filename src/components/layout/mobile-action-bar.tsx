"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

/** Mobile-only call bar — WhatsApp is handled by the floating button. */
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <a
        href={site.phoneHref}
        className="mx-auto flex h-11 w-full max-w-lg items-center justify-center gap-2 rounded-md bg-primary text-sm font-bold text-primary-foreground shadow-brand active:opacity-90"
      >
        <Phone className="size-4" />
        Call {site.phone}
      </a>
    </div>
  );
}
