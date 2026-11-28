import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { defaultSiteConfig, type ServiceGallery } from "@/lib/site-config";
import {
  mergeServiceGalleries,
  slugifyServiceName,
} from "@/lib/service-content";
import { hasDatabase, prisma } from "@/lib/db";
import { revalidateStorefront } from "@/lib/revalidate";

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

function normalizeGalleries(input: unknown): ServiceGallery[] {
  if (!Array.isArray(input)) return [];
  return input.map((cat) => {
    const c = cat as ServiceGallery;
    return {
      id: String(c.id || "").trim(),
      label: String(c.label || "").trim(),
      hint: String(c.hint || "").trim(),
      images: Array.isArray(c.images)
        ? c.images.map((img) => {
            const name = String(img?.name || "").trim();
            return {
              name,
              image: String(img?.image || "").trim(),
              slug: String(img?.slug || slugifyServiceName(name)).trim(),
              description: String(img?.description || "").trim(),
            };
          })
        : [],
    };
  }).filter((c) => c.id);
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const fallback = defaultSiteConfig().serviceGalleries;
  if (!hasDatabase()) {
    return NextResponse.json({ galleries: fallback, source: "defaults" });
  }

  try {
    const row = await prisma.siteSettings.findUnique({
      where: { id: "default" },
      select: { serviceGalleries: true },
    });
    const raw = row?.serviceGalleries;
    if (!raw || raw === "[]") {
      return NextResponse.json({ galleries: fallback, source: "defaults" });
    }
    const stored = normalizeGalleries(JSON.parse(raw));
    return NextResponse.json({
      galleries: mergeServiceGalleries(fallback, stored),
      source: "database",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ galleries: fallback, source: "defaults" });
  }
}

export async function PUT(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  try {
    const body = await request.json();
    const incoming = normalizeGalleries(body.galleries);
    if (!incoming.length) {
      return NextResponse.json({ error: "No service galleries provided." }, { status: 400 });
    }

    const fallback = defaultSiteConfig().serviceGalleries;
    const merged = mergeServiceGalleries(fallback, incoming);
    const payload = JSON.stringify(merged);

    const site = defaultSiteConfig();
    await prisma.siteSettings.upsert({
      where: { id: "default" },
      create: {
        id: "default",
        name: site.name,
        serviceGalleries: payload,
      },
      update: {
        serviceGalleries: payload,
      },
    });

    revalidateStorefront();
    return NextResponse.json({ galleries: merged, ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not save service descriptions." }, { status: 500 });
  }
}
