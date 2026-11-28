import {
  categories,
  serviceHighlights,
  site,
  type ServiceCategoryId,
} from "@/lib/site";
import { buildDefaultServiceGalleries } from "@/lib/service-content";

export type SitePhone = {
  number: string;
  href: string;
  label: string;
  whatsapp?: boolean;
};

export type ServiceCard = {
  title: string;
  copy: string;
  image: string;
  href: string;
};

export type HeroTile = {
  src: string;
  alt: string;
  label: string;
  wide: boolean;
};

export type CategoryCard = {
  name: string;
  href: string;
  copy: string;
  image: string;
  accent: string;
};

export type ServiceGalleryImage = {
  name: string;
  image: string;
  slug?: string;
  description?: string;
};

export type ServiceGallery = {
  id: ServiceCategoryId | string;
  label: string;
  hint: string;
  images: ServiceGalleryImage[];
};

export type SiteConfig = {
  name: string;
  shortName: string;
  ownerName: string;
  tagline: string;
  description: string;
  phones: SitePhone[];
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  address: string;
  logoSrc: string;
  cardSrc: string;
  mapsHref: string;
  directionsHref: string;
  mapsEmbedSrc: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  highlights: string[];
  ledSizes: readonly string[];
  serviceCards: ServiceCard[];
  heroTiles: HeroTile[];
  categoryCards: CategoryCard[];
  serviceGalleries: ServiceGallery[];
  ownerIntroVideoUrl: string;
  ownerIntroTitle: string;
  ownerIntroSubtitle: string;
};

export type CmsTeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
  isOwner: boolean;
  sortOrder: number;
};

function defaultServiceCards(): ServiceCard[] {
  return serviceHighlights.map((item) => ({
    title: item.title,
    copy: item.copy,
    image: item.image,
    href: item.href,
  }));
}

function defaultHeroTiles(): HeroTile[] {
  return [
    { src: "/images/tech-master/micro-solder.jpg", alt: "Laptop motherboard micro-soldering", label: "Board repair", wide: true },
    { src: "/images/tech-master/laptop-gaming.jpg", alt: "Gaming laptop service", label: "Laptops", wide: false },
    { src: "/images/tech-master/pc-desktop.jpg", alt: "Desktop PC build and repair", label: "PCs", wide: false },
  ];
}

function defaultCategoryCards(): CategoryCard[] {
  return categories.map((item) => ({
    name: item.name,
    href: item.href,
    copy: item.copy,
    image: item.image,
    accent: item.accent,
  }));
}

function defaultServiceGalleries(): ServiceGallery[] {
  return buildDefaultServiceGalleries();
}

export function defaultSiteConfig(): SiteConfig {
  return {
    name: site.name,
    shortName: site.shortName,
    ownerName: site.ownerName,
    tagline: site.tagline,
    description: site.description,
    phones: site.phones.map((p) => ({
      number: p.number,
      href: p.href,
      label: p.label,
      whatsapp: "whatsapp" in p ? Boolean(p.whatsapp) : false,
    })),
    phone: site.phone,
    phoneHref: site.phoneHref,
    whatsappNumber: site.whatsappNumber,
    whatsappHref: site.whatsappHref,
    email: site.email,
    emailHref: site.emailHref,
    address: site.address,
    logoSrc: site.logoSrc,
    cardSrc: site.cardSrc,
    mapsHref: site.mapsHref,
    directionsHref: site.directionsHref,
    mapsEmbedSrc: site.mapsEmbedSrc,
    heroEyebrow: "TECH MASTER · SHOP #240 · PWD ISLAMABAD",
    heroTitle: "Laptop, computer & phone repair you can trust",
    heroSubtitle:
      "Chip-level repair, networking and IT solutions — Khizar Hayat at Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad.",
    highlights: [...site.highlights],
    ledSizes: site.ledSizes,
    serviceCards: defaultServiceCards(),
    heroTiles: defaultHeroTiles(),
    categoryCards: defaultCategoryCards(),
    serviceGalleries: defaultServiceGalleries(),
    ownerIntroVideoUrl: "",
    ownerIntroTitle: "A word from the owner",
    ownerIntroSubtitle:
      "Short intro from Khizar Hayat — Tech Master repair lab in PWD Islamabad.",
  };
}
