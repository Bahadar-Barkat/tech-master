import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";
import { neon } from "@neondatabase/serverless";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function createClient() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }

  // Neon HTTP uses fetch — Next.js caches fetch by default, which made
  // public pages show stale products after admin updates. Always bypass cache.
  const sql = neon(connectionString, {
    fetchOptions: { cache: "no-store" },
  });
  const adapter = new PrismaNeonHTTP(sql);
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/** Safe product fields — excludes DateTime (broken on PrismaNeonHTTP). */
export const productSelect = {
  id: true,
  name: true,
  description: true,
  image: true,
  category: true,
  quantity: true,
  price: true,
  sortOrder: true,
  active: true,
} as const;
