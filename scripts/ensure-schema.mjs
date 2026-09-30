/**
 * Ensure Product columns exist (Neon HTTPS — works when Prisma TCP fails).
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
    // no local .env (e.g. Vercel)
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
  console.log("[ensure-schema] Product.quantity and Product.price ready");
} catch (error) {
  console.error("[ensure-schema] Failed:", error);
  process.exit(1);
}
