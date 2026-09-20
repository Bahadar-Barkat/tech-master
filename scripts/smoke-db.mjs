import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";
import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("FAIL missing DATABASE_URL");
  process.exit(1);
}

const prisma = new PrismaClient({
  adapter: new PrismaNeonHTTP(neon(connectionString)),
});

const productSelect = {
  id: true,
  name: true,
  description: true,
  image: true,
  category: true,
  sortOrder: true,
  active: true,
};

try {
  const withDates = await prisma.product.findMany({ take: 1 }).then(
    () => "UNEXPECTED_OK",
    (e) => e.message,
  );
  const safe = await prisma.product.findMany({ take: 2, select: productSelect });
  console.log("withDates:", String(withDates).slice(0, 120));
  console.log("OK safe rows:", safe.length, safe[0]?.name);
} catch (error) {
  console.error("FAIL", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
