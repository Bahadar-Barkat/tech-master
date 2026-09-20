/**
 * Ensure Product.quantity exists (Neon HTTPS — works when Prisma TCP fails).
 */
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.warn("[ensure-schema] DATABASE_URL missing — skip");
  process.exit(0);
}

const sql = neon(url);

try {
  await sql`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "quantity" INTEGER NOT NULL DEFAULT 0`;
  console.log("[ensure-schema] Product.quantity ready");
} catch (error) {
  console.error("[ensure-schema] Failed:", error);
  process.exit(1);
}
