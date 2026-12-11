import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { defaultSiteConfig } from "@/lib/site-config";
import { hasDatabase, prisma } from "@/lib/db";
import { revalidateStorefront } from "@/lib/revalidate";

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  const fallback = defaultSiteConfig();
  const row = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  if (!row) {
    return NextResponse.json({
      settings: {
        name: fallback.name,
        phone1: fallback.phones[0]?.number || "",
        phone2: fallback.phones[1]?.number || "",
        phone3: fallback.phones[2]?.number || "",
        whatsappNumber: fallback.whatsappNumber,
        address: fallback.address,
        mapsHref: fallback.mapsHref,
        directionsHref: fallback.directionsHref,
        mapsEmbedSrc: fallback.mapsEmbedSrc,
        heroEyebrow: fallback.heroEyebrow,
        heroTitle: fallback.heroTitle,
        heroSubtitle: fallback.heroSubtitle,
        highlight1: fallback.highlights[0] || "",
        highlight2: fallback.highlights[1] || "",
        highlight3: fallback.highlights[2] || "",
        ownerIntroVideoUrl: fallback.ownerIntroVideoUrl,
        ownerIntroTitle: fallback.ownerIntroTitle,
        ownerIntroSubtitle: fallback.ownerIntroSubtitle,
      },
    });
  }

  return NextResponse.json({
    settings: {
      name: row.name,
      phone1: row.phone1,
      phone2: row.phone2,
      phone3: row.phone3,
      whatsappNumber: row.whatsappNumber,
      address: row.address,
      mapsHref: row.mapsHref,
      directionsHref: row.directionsHref,
      mapsEmbedSrc: row.mapsEmbedSrc,
      heroEyebrow: row.heroEyebrow,
      heroTitle: row.heroTitle,
      heroSubtitle: row.heroSubtitle,
      highlight1: row.highlight1,
      highlight2: row.highlight2,
      highlight3: row.highlight3,
      ownerIntroVideoUrl: row.ownerIntroVideoUrl || "",
      ownerIntroTitle: row.ownerIntroTitle || "",
      ownerIntroSubtitle: row.ownerIntroSubtitle || "",
    },
  });
}

export async function PUT(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  try {
    const body = await request.json();

    const data = {
      name: String(body.name || "").trim(),
      phone1: String(body.phone1 || "").trim(),
      phone2: String(body.phone2 || "").trim(),
      phone3: String(body.phone3 || "").trim(),
      whatsappNumber: String(body.whatsappNumber || "").trim(),
      address: String(body.address || "").trim(),
      mapsHref: String(body.mapsHref || "").trim(),
      directionsHref: String(body.directionsHref || "").trim(),
      mapsEmbedSrc: String(body.mapsEmbedSrc || "").trim(),
      heroEyebrow: String(body.heroEyebrow || "").trim(),
      heroTitle: String(body.heroTitle || "").trim(),
      heroSubtitle: String(body.heroSubtitle || "").trim(),
      highlight1: String(body.highlight1 || "").trim(),
      highlight2: String(body.highlight2 || "").trim(),
      highlight3: String(body.highlight3 || "").trim(),
      ownerIntroVideoUrl: String(body.ownerIntroVideoUrl || "").trim(),
      ownerIntroTitle: String(body.ownerIntroTitle || "").trim(),
      ownerIntroSubtitle: String(body.ownerIntroSubtitle || "").trim(),
    };

    if (!data.name || !data.phone1 || !data.address) {
      return NextResponse.json(
        { error: "Shop name, phone 1 and address are required." },
        { status: 400 },
      );
    }

    const fallback = defaultSiteConfig();
    const settings = await prisma.siteSettings.upsert({
      where: { id: "default" },
      create: {
        id: "default",
        ...data,
        shortName: "TechMaster",
        tagline: fallback.tagline,
        description: fallback.description,
        mapsHref: data.mapsHref || fallback.mapsHref,
        directionsHref: data.directionsHref || fallback.directionsHref,
        mapsEmbedSrc: data.mapsEmbedSrc || fallback.mapsEmbedSrc,
      },
      update: data,
    });

    revalidateStorefront();
    return NextResponse.json({
      settings: {
        name: settings.name,
        phone1: settings.phone1,
        phone2: settings.phone2,
        phone3: settings.phone3,
        whatsappNumber: settings.whatsappNumber,
        address: settings.address,
        mapsHref: settings.mapsHref,
        directionsHref: settings.directionsHref,
        mapsEmbedSrc: settings.mapsEmbedSrc,
        heroEyebrow: settings.heroEyebrow,
        heroTitle: settings.heroTitle,
        heroSubtitle: settings.heroSubtitle,
        highlight1: settings.highlight1,
        highlight2: settings.highlight2,
        highlight3: settings.highlight3,
        ownerIntroVideoUrl: settings.ownerIntroVideoUrl,
        ownerIntroTitle: settings.ownerIntroTitle,
        ownerIntroSubtitle: settings.ownerIntroSubtitle,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not save settings." }, { status: 500 });
  }
}
