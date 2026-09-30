/**
 * Neon DB setup over HTTPS (works when Prisma TCP/IPv6 fails on Windows).
 */
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing in .env");
  process.exit(1);
}

const sql = neon(url);

const products = [
  ["Professional Laptop", "", "/images/category-laptop.jpg", "LAPTOPS", 1],
  ["Everyday Laptop", "", "/images/feat-laptop-everyday.jpg", "LAPTOPS", 2],
  ["Slim Ultrabook", "", "/images/laptop-01.jpg", "LAPTOPS", 3],
  ["Closed Laptop", "", "/images/laptop-02.jpg", "LAPTOPS", 4],
  ["Business Laptop", "", "/images/laptop-03.jpg", "LAPTOPS", 5],
  ["Keyboard View", "", "/images/laptop-04.jpg", "LAPTOPS", 6],
  ["Work Laptop", "", "/images/laptop-05.jpg", "LAPTOPS", 7],
  ["Student Laptop", "", "/images/laptop-06.jpg", "LAPTOPS", 8],
  ["Laptop with Mouse", "", "/images/laptop-07.jpg", "LAPTOPS", 9],
  ["Performance Laptop", "", "/images/laptop-08.jpg", "LAPTOPS", 10],
  ["Desktop Setup", "", "/images/category-desktop.jpg", "COMPUTERS", 1],
  ["Workstation", "", "/images/hero-workstation.jpg", "COMPUTERS", 2],
  ["PC Tower", "", "/images/pc-01.jpg", "COMPUTERS", 3],
  ["Full Desktop Kit", "", "/images/pc-02.jpg", "COMPUTERS", 4],
  ["All-in-One Style", "", "/images/pc-03.jpg", "COMPUTERS", 5],
  ["Glass Side Panel PC", "", "/images/pc-04.jpg", "COMPUTERS", 6],
  ["Office Desktop", "", "/images/pc-05.jpg", "COMPUTERS", 7],
  ["Monitor + Tower", "", "/images/pc-06.jpg", "COMPUTERS", 8],
  ["PC Case", "", "/images/feat-pc-case.jpg", "COMPUTERS", 9],
  ["Keyboard", "", "/images/acc-keyboard.jpg", "ACCESSORIES", 1],
  ["Mouse", "", "/images/acc-mouse.jpg", "ACCESSORIES", 2],
  ["Keyboard & Mouse Set", "", "/images/feat-keyboard-mouse.jpg", "ACCESSORIES", 3],
  ["Headset", "", "/images/feat-headset.jpg", "ACCESSORIES", 4],
  ["Speakers", "", "/images/feat-speakers.jpg", "ACCESSORIES", 5],
  ["Cables & Adapters", "", "/images/feat-cables.jpg", "ACCESSORIES", 6],
  ["Accessories Bundle", "", "/images/category-accessories.jpg", "ACCESSORIES", 7],
  ["RAM / Memory", "", "/images/feat-ram.jpg", "SPARE_PARTS", 1],
  ["SSD Storage", "", "/images/feat-storage.jpg", "SPARE_PARTS", 2],
  ["Hard Disk (HDD)", "", "/images/part-hdd.jpg", "SPARE_PARTS", 3],
  ["DVD / Optical Drive", "", "/images/part-dvd.jpg", "SPARE_PARTS", 4],
  ["GPU / Graphics", "", "/images/feat-gpu.jpg", "SPARE_PARTS", 5],
  ["Motherboard & CPU", "", "/images/feat-motherboard.jpg", "SPARE_PARTS", 6],
  ["Power Supply & Cooling", "", "/images/feat-psu-cooling.jpg", "SPARE_PARTS", 7],
  ["Laptop Spare Parts", "", "/images/spare-laptop-parts.jpg", "SPARE_PARTS", 8],
  ["Components Mix", "", "/images/category-components.jpg", "SPARE_PARTS", 9],
  ['32" LED / LCD', "A practical smaller screen for bedrooms, shops and everyday viewing.", "/images/display-32.jpg", "DISPLAYS", 1],
  ['42" LED / LCD', "A balanced mid-size display for living rooms and offices.", "/images/display-42.jpg", "DISPLAYS", 2],
  ['50" LED / LCD', "A larger screen option for bigger rooms — ask for current stock.", "/images/display-50.jpg", "DISPLAYS", 3],
];

async function main() {
  console.log("Connecting via Neon HTTPS...");
  await sql`SELECT 1 as ok`;
  console.log("Connected.");

  await sql`
    DO $$ BEGIN
      CREATE TYPE "ProductCategory" AS ENUM ('LAPTOPS', 'COMPUTERS', 'ACCESSORIES', 'SPARE_PARTS', 'DISPLAYS');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "AdminUser" (
      "id" TEXT PRIMARY KEY,
      "email" TEXT NOT NULL UNIQUE,
      "passwordHash" TEXT NOT NULL,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Product" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "description" TEXT NOT NULL DEFAULT '',
      "image" TEXT NOT NULL,
      "category" "ProductCategory" NOT NULL,
      "quantity" INTEGER NOT NULL DEFAULT 0,
      "price" INTEGER NOT NULL DEFAULT 0,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "active" BOOLEAN NOT NULL DEFAULT true,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await sql`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "quantity" INTEGER NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "price" INTEGER NOT NULL DEFAULT 0`;

  await sql`CREATE INDEX IF NOT EXISTS "Product_category_sortOrder_idx" ON "Product"("category", "sortOrder")`;

  const email = "zeeshanlaptop35@gmail.com";
  const passwordHash = await bcrypt.hash("Zeeshan@xyz123", 12);
  const adminId = "admin_" + Date.now();

  await sql`
    INSERT INTO "AdminUser" ("id", "email", "passwordHash", "createdAt", "updatedAt")
    VALUES (${adminId}, ${email}, ${passwordHash}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    ON CONFLICT ("email") DO UPDATE
    SET "passwordHash" = EXCLUDED."passwordHash", "updatedAt" = CURRENT_TIMESTAMP
  `;
  console.log("Admin saved:", email);

  const existing = await sql`SELECT COUNT(*)::int AS count FROM "Product"`;
  const count = Number(existing[0]?.count || 0);

  if (count === 0) {
    for (let i = 0; i < products.length; i++) {
      const [name, description, image, category, sortOrder] = products[i];
      const id = "prod_" + Date.now() + "_" + i;
      await sql`
        INSERT INTO "Product" ("id", "name", "description", "image", "category", "sortOrder", "active", "createdAt", "updatedAt")
        VALUES (${id}, ${name}, ${description}, ${image}, ${category}::"ProductCategory", ${sortOrder}, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      `;
    }
    console.log("Seeded", products.length, "products.");
  } else {
    console.log("Skipped product seed —", count, "already exist.");
  }

  console.log("DONE. Database ready.");
}

main().catch((e) => {
  console.error("SETUP FAILED:", e.message || e);
  process.exit(1);
});
