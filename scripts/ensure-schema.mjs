/**
 * Ensure Product / Team / SiteSettings tables & columns exist (Neon HTTP).
 */
import { readFileSync } from "fs";
import { neon } from "@neondatabase/serverless";

function loadLocalEnv() {
  try {
    const text = readFileSync(new URL("../.env", import.meta.url), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const i = t.indexOf("=");
      if (i < 0) continue;
      const key = t.slice(0, i);
      let value = t.slice(i + 1);
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // no local .env
  }
}

if (!process.env.DATABASE_URL?.trim()) loadLocalEnv();

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.warn("[ensure-schema] DATABASE_URL missing — skip");
  process.exit(0);
}

const sql = neon(url);

try {
  await sql`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "quantity" INTEGER NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "price" INTEGER NOT NULL DEFAULT 0`;

  await sql`
    CREATE TABLE IF NOT EXISTS "TeamMember" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "role" TEXT NOT NULL DEFAULT '',
      "image" TEXT NOT NULL,
      "isOwner" BOOLEAN NOT NULL DEFAULT false,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "active" BOOLEAN NOT NULL DEFAULT true
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS "TeamMember_sortOrder_idx" ON "TeamMember"("sortOrder")`;

  await sql`
    CREATE TABLE IF NOT EXISTS "SiteSettings" (
      "id" TEXT PRIMARY KEY DEFAULT 'default',
      "name" TEXT NOT NULL DEFAULT '786 Laptop House',
      "shortName" TEXT NOT NULL DEFAULT '786Laptops',
      "tagline" TEXT NOT NULL DEFAULT '',
      "description" TEXT NOT NULL DEFAULT '',
      "phone1" TEXT NOT NULL DEFAULT '',
      "phone2" TEXT NOT NULL DEFAULT '',
      "phone3" TEXT NOT NULL DEFAULT '',
      "whatsappNumber" TEXT NOT NULL DEFAULT '',
      "address" TEXT NOT NULL DEFAULT '',
      "mapsHref" TEXT NOT NULL DEFAULT '',
      "directionsHref" TEXT NOT NULL DEFAULT '',
      "mapsEmbedSrc" TEXT NOT NULL DEFAULT '',
      "heroEyebrow" TEXT NOT NULL DEFAULT '',
      "heroTitle" TEXT NOT NULL DEFAULT '',
      "heroSubtitle" TEXT NOT NULL DEFAULT '',
      "highlight1" TEXT NOT NULL DEFAULT '',
      "highlight2" TEXT NOT NULL DEFAULT '',
      "highlight3" TEXT NOT NULL DEFAULT '',
      "serviceCards" TEXT NOT NULL DEFAULT '[]',
      "heroTiles" TEXT NOT NULL DEFAULT '[]',
      "categoryCards" TEXT NOT NULL DEFAULT '[]',
      "serviceGalleries" TEXT NOT NULL DEFAULT '[]'
    )
  `;

  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "heroTiles" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "categoryCards" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "serviceGalleries" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroVideoUrl" TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroTitle" TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroSubtitle" TEXT NOT NULL DEFAULT ''`;

  console.log("[ensure-schema] Product + TeamMember + SiteSettings ready");
} catch (error) {
  console.error("[ensure-schema] Failed:", error);
  process.exit(1);
}
