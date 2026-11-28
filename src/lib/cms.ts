import { unstable_noStore as noStore } from "next/cache";
import {
  defaultSiteConfig,
  type CategoryCard,
  type CmsTeamMember,
  type HeroTile,
  type ServiceCard,
  type ServiceGallery,
  type SiteConfig,
  type SitePhone,
} from "@/lib/site-config";
import { mergeServiceGalleries, slugifyServiceName } from "@/lib/service-content";
import { teamMembers as staticTeam } from "@/lib/site";
import { hasDatabase, prisma } from "@/lib/db";

export type { CmsTeamMember, ServiceCard, SiteConfig, SitePhone };
export { defaultSiteConfig };

function telHref(number: string) {
  const digits = number.replace(/[^\d+]/g, "");
  const normalized = digits.startsWith("+")
    ? digits
    : digits.startsWith("0")
      ? `+92${digits.slice(1)}`
      : `+${digits}`;
  return `tel:${normalized}`;
}

function waHref(number: string) {
  const digits = number.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `92${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

function parseJsonArray<T>(raw: string | null | undefined, fallback: T[], mapItem: (item: T) => T): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as T[];
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    return parsed.map(mapItem);
  } catch {
    return fallback;
  }
}

function parseServiceCards(raw: string | null | undefined, fallback: ServiceCard[]): ServiceCard[] {
  return parseJsonArray(raw, fallback, (item) => ({
    title: String(item.title || ""),
    copy: String(item.copy || ""),
    image: String(item.image || ""),
    href: String(item.href || "/services"),
  }));
}

function parseHeroTiles(raw: string | null | undefined, fallback: HeroTile[]): HeroTile[] {
  return parseJsonArray(raw, fallback, (item) => ({
    src: String(item.src || ""),
    alt: String(item.alt || ""),
    label: String(item.label || ""),
    wide: Boolean(item.wide),
  }));
}

function parseCategoryCards(raw: string | null | undefined, fallback: CategoryCard[]): CategoryCard[] {
  return parseJsonArray(raw, fallback, (item) => ({
    name: String(item.name || ""),
    href: String(item.href || "/"),
    copy: String(item.copy || ""),
    image: String(item.image || ""),
    accent: String(item.accent || "accent-navy"),
  }));
}

function parseServiceGalleries(
  raw: string | null | undefined,
  fallback: ServiceGallery[],
): ServiceGallery[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as ServiceGallery[];
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    const normalized = parsed.map((item) => ({
      id: String(item.id || ""),
      label: String(item.label || ""),
      hint: String(item.hint || ""),
      images: Array.isArray(item.images)
        ? item.images.map((img) => {
            const name = String(img?.name || "");
            return {
              name,
              image: String(img?.image || ""),
              slug: String(img?.slug || slugifyServiceName(name)),
              description: String(img?.description || ""),
            };
          })
        : [],
    }));
    return mergeServiceGalleries(fallback, normalized);
  } catch {
    return fallback;
  }
}

function buildPhones(phone1: string, phone2: string, phone3: string, whatsappNumber: string): SitePhone[] {
  const list = [phone1, phone2, phone3].map((n) => n.trim()).filter(Boolean);
  const wa = whatsappNumber.trim();
  return list.map((number) => ({
    number,
    href: telHref(number),
    label: wa && number === wa ? "Call / WhatsApp" : "Call",
    whatsapp: Boolean(wa && number === wa),
  }));
}

export async function getSiteConfig(): Promise<SiteConfig> {
  noStore();
  const fallback = defaultSiteConfig();
  if (!hasDatabase()) return fallback;

  try {
    const row = await prisma.siteSettings.findUnique({
      where: { id: "default" },
      select: {
        name: true,
        shortName: true,
        tagline: true,
        description: true,
        phone1: true,
        phone2: true,
        phone3: true,
        whatsappNumber: true,
        address: true,
        mapsHref: true,
        directionsHref: true,
        mapsEmbedSrc: true,
        heroEyebrow: true,
        heroTitle: true,
        heroSubtitle: true,
        highlight1: true,
        highlight2: true,
        highlight3: true,
        serviceCards: true,
        heroTiles: true,
        categoryCards: true,
        serviceGalleries: true,
        ownerIntroVideoUrl: true,
        ownerIntroTitle: true,
        ownerIntroSubtitle: true,
      },
    });
    if (!row) return fallback;

    const phones = buildPhones(row.phone1, row.phone2, row.phone3, row.whatsappNumber);
    const primary = phones[0];
    const wa = row.whatsappNumber.trim() || fallback.whatsappNumber;
    const highlights = [row.highlight1, row.highlight2, row.highlight3]
      .map((h) => h.trim())
      .filter(Boolean);

    return {
      name: row.name.trim() || fallback.name,
      shortName: row.shortName.trim() || fallback.shortName,
      ownerName: fallback.ownerName,
      tagline: row.tagline.trim() || fallback.tagline,
      description: row.description.trim() || fallback.description,
      phones: phones.length ? phones : fallback.phones,
      phone: primary?.number || fallback.phone,
      phoneHref: primary?.href || fallback.phoneHref,
      whatsappNumber: wa,
      whatsappHref: waHref(wa),
      email: fallback.email,
      emailHref: fallback.emailHref,
      address: row.address.trim() || fallback.address,
      logoSrc: fallback.logoSrc,
      cardSrc: fallback.cardSrc,
      mapsHref: row.mapsHref.trim() || fallback.mapsHref,
      directionsHref: row.directionsHref.trim() || fallback.directionsHref,
      mapsEmbedSrc: row.mapsEmbedSrc.trim() || fallback.mapsEmbedSrc,
      heroEyebrow: row.heroEyebrow.trim() || fallback.heroEyebrow,
      heroTitle: row.heroTitle.trim() || fallback.heroTitle,
      heroSubtitle: row.heroSubtitle.trim() || fallback.heroSubtitle,
      highlights: highlights.length ? highlights : fallback.highlights,
      ledSizes: fallback.ledSizes,
      serviceCards: parseServiceCards(row.serviceCards, fallback.serviceCards),
      heroTiles: parseHeroTiles(row.heroTiles, fallback.heroTiles),
      categoryCards: parseCategoryCards(row.categoryCards, fallback.categoryCards),
      serviceGalleries: parseServiceGalleries(row.serviceGalleries, fallback.serviceGalleries),
      ownerIntroVideoUrl: row.ownerIntroVideoUrl?.trim() || fallback.ownerIntroVideoUrl,
      // Fixed copy — not editable in admin
      ownerIntroTitle: fallback.ownerIntroTitle,
      ownerIntroSubtitle: fallback.ownerIntroSubtitle,
    };
  } catch (error) {
    console.error("[cms] getSiteConfig failed", error);
    return fallback;
  }
}

export async function getTeamMembers(): Promise<CmsTeamMember[]> {
  noStore();
  const fallback = staticTeam.map((m, index) => ({
    id: `static-team-${index}`,
    name: m.name,
    role: m.role,
    image: m.image,
    isOwner: Boolean(m.isOwner),
    sortOrder: index,
  }));

  if (!hasDatabase()) return fallback;

  try {
    const rows = await prisma.teamMember.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: {
        id: true,
        name: true,
        role: true,
        image: true,
        isOwner: true,
        sortOrder: true,
      },
    });
    return rows.length ? rows : fallback;
  } catch (error) {
    console.error("[cms] getTeamMembers failed", error);
    return fallback;
  }
}
