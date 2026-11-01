import {
  categories,
  serviceCategories,
  serviceHighlights,
  site,
  type ServiceCategoryId,
} from "@/lib/site";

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
  tagline: string;
  description: string;
  phones: SitePhone[];
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  address: string;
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
    { src: "/images/laptop-07.jpg", alt: "Laptop on desk", label: "Laptops", wide: true },
    { src: "/images/feat-led-42.jpg", alt: "LED television", label: "LED TVs", wide: false },
    { src: "/images/pc-06.jpg", alt: "Desktop computer", label: "PCs", wide: false },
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
  return serviceCategories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    hint: cat.hint,
    images: cat.images.map((img) => ({ name: img.name, image: img.image })),
  }));
}

export function defaultSiteConfig(): SiteConfig {
  return {
    name: site.name,
    shortName: site.shortName,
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
    address: site.address,
    mapsHref: site.mapsHref,
    directionsHref: site.directionsHref,
    mapsEmbedSrc: site.mapsEmbedSrc,
    heroEyebrow: "786 COMPUTER · KHANEWAL",
    heroTitle: "Laptop House",
    heroSubtitle:
      "Buy and sell computers, laptops and LED TVs. Accessories, spare parts and guaranteed repair service at Computer Market, Khanewal.",
    highlights: [...site.highlights],
    ledSizes: site.ledSizes,
    serviceCards: defaultServiceCards(),
    heroTiles: defaultHeroTiles(),
    categoryCards: defaultCategoryCards(),
    serviceGalleries: defaultServiceGalleries(),
    ownerIntroVideoUrl: "",
    ownerIntroTitle: "A message from the owner",
    ownerIntroSubtitle:
      "Hear about 786 Laptop House — our products, repairs, and how we help customers in Khanewal.",
  };
}
