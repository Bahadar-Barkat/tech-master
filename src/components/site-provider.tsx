"use client";

import { createContext, useContext } from "react";
import { defaultSiteConfig, type SiteConfig } from "@/lib/site-config";

const SiteContext = createContext<SiteConfig>(defaultSiteConfig());

export function SiteProvider({
  value,
  children,
}: {
  value: SiteConfig;
  children: React.ReactNode;
}) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
