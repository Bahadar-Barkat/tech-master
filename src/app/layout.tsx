import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Saira } from "next/font/google";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { SiteProvider } from "@/components/site-provider";
import { getSiteConfig } from "@/lib/cms";
import { defaultSiteConfig } from "@/lib/site-config";
import "./globals.css";

/** Body: technical IBM Plex — distinct from 786 DM Sans / Figtree. */
const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

/** Display: condensed Saira — matches shop signage energy, not Outfit/Space Grotesk. */
const saira = Saira({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  const brand = site.shortName || "TechMaster";
  return {
    title: {
      default: brand,
      template: `%s | ${brand}`,
    },
    applicationName: brand,
    description: site.description,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
        { url: "/favicon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = await getSiteConfig().catch(() => defaultSiteConfig());

  return (
    <html lang="en" className={`${ibmPlex.variable} ${saira.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans antialiased">
        <SiteProvider value={site}>
          <SiteHeader />
          <main className="pb-20 md:pb-0">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
          <MobileActionBar />
        </SiteProvider>
      </body>
    </html>
  );
}
