/**
 * Reset the single admin login in DB (bcrypt hash). Not read from .env at runtime.
 * Usage: node --env-file=.env scripts/set-admin-account.mjs
 */
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
try {
  for (const line of readFileSync(join(root, ".env"), "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#") || !t.includes("=")) continue;
    const i = t.indexOf("=");
    const k = t.slice(0, i);
    let v = t.slice(i + 1);
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
} catch {
  /* ignore */
}

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const email = "admin@gmail.com";
const password = "admin@123";
const sql = neon(url);
const passwordHash = await bcrypt.hash(password, 12);
const id = `admin_${Date.now()}`;

await sql`DELETE FROM "AdminUser"`;
await sql`
  INSERT INTO "AdminUser" ("id", "email", "passwordHash", "createdAt", "updatedAt")
  VALUES (${id}, ${email}, ${passwordHash}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
`;

console.log("Admin account set in DB:", email);
