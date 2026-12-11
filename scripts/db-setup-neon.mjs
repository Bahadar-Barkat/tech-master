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
  ['32" LED TV', "A compact screen for bedrooms, shops and everyday viewing.", "/images/display-32.jpg", "DISPLAYS", 1],
  ['40" LED TV', "A versatile size for relaxed viewing at home.", "/images/display-42.jpg", "DISPLAYS", 2],
  ['55" LED TV', "A larger screen for an immersive living-room setup.", "/images/display-50.jpg", "DISPLAYS", 3],
  ['85" LED TV', "Ask the store about availability of this extra-large screen size.", "/images/feat-led-50.jpg", "DISPLAYS", 4],
  ["LED TV Collection", "Browse display styles and ask the store about current models and availability.", "/images/category-displays.jpg", "DISPLAYS", 5],
  ["Slim LED TV", "A slim-screen display style. Contact us to confirm current stock and pricing.", "/images/feat-led-42.jpg", "DISPLAYS", 6],
  ["LED TV Display", "Explore another display style and ask us about available options.", "/images/feat-led-32.jpg", "DISPLAYS", 7],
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

  await sql`
    CREATE TABLE IF NOT EXISTS "TeamMember" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "role" TEXT NOT NULL DEFAULT '',
      "image" TEXT NOT NULL,
      "isOwner" BOOLEAN NOT NULL DEFAULT false,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "active" BOOLEAN NOT NULL DEFAULT true
    );
  `;
  await sql`CREATE INDEX IF NOT EXISTS "TeamMember_sortOrder_idx" ON "TeamMember"("sortOrder")`;

  await sql`
    CREATE TABLE IF NOT EXISTS "SiteSettings" (
      "id" TEXT PRIMARY KEY DEFAULT 'default',
      "name" TEXT NOT NULL DEFAULT 'Tech Master',
      "shortName" TEXT NOT NULL DEFAULT 'TechMaster',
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
      "serviceGalleries" TEXT NOT NULL DEFAULT '[]',
      "ownerIntroVideoUrl" TEXT NOT NULL DEFAULT '',
      "ownerIntroTitle" TEXT NOT NULL DEFAULT '',
      "ownerIntroSubtitle" TEXT NOT NULL DEFAULT ''
    );
  `;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "shortName" TEXT NOT NULL DEFAULT 'TechMaster'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "serviceGalleries" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroVideoUrl" TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroTitle" TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "ownerIntroSubtitle" TEXT NOT NULL DEFAULT ''`;

  // Tech Master storefront defaults (safe to re-run — fills blanks / upserts identity fields).
  await sql`
    INSERT INTO "SiteSettings" (
      "id", "name", "shortName", "tagline", "description",
      "phone1", "whatsappNumber", "address",
      "mapsHref", "directionsHref", "mapsEmbedSrc",
      "heroEyebrow", "heroTitle", "heroSubtitle",
      "highlight1", "highlight2", "highlight3",
      "ownerIntroTitle", "ownerIntroSubtitle"
    ) VALUES (
      'default',
      'Tech Master',
      'TechMaster',
      'Laptop · Computers · Smartphone · Tablet · Fix',
      'Tech Master — laptop, computer, phone/tablet and chip-level repair, plus networking and IT solutions. Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad.',
      '0311-7101110',
      '0311-7101110',
      'Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad',
      'https://www.google.com/maps/place/Tech+Master+laptop+Repairing+%7C+Mobile+Repairing/@33.567703,73.1384837,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfed9ac7dd0ffd:0x8563422099b1462a!8m2!3d33.567703!4d73.1384837!16s%2Fg%2F11ssf956pt?entry=ttu',
      'https://www.google.com/maps/dir/?api=1&destination=33.567703,73.1384837',
      'https://maps.google.com/maps?cid=9628855828732347946&hl=en&z=17&output=embed',
      'TECH MASTER · SHOP #240 · PWD ISLAMABAD',
      'Laptop, computer & phone repair you can trust',
      'Chip-level repair, networking and IT solutions — Khizar Hayat at Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad.',
      'Laptop, computer, phone & tablet repair',
      'Chip-level repair · networking · IT solutions',
      'Shop #240 Basement Mobile Market · PWD Islamabad',
      'A word from the owner',
      'Short intro from Khizar Hayat — Tech Master repair lab in PWD Islamabad.'
    )
    ON CONFLICT ("id") DO UPDATE SET
      "name" = EXCLUDED."name",
      "shortName" = EXCLUDED."shortName",
      "tagline" = EXCLUDED."tagline",
      "description" = EXCLUDED."description",
      "phone1" = CASE WHEN "SiteSettings"."phone1" = '' THEN EXCLUDED."phone1" ELSE "SiteSettings"."phone1" END,
      "whatsappNumber" = CASE WHEN "SiteSettings"."whatsappNumber" = '' THEN EXCLUDED."whatsappNumber" ELSE "SiteSettings"."whatsappNumber" END,
      "address" = CASE WHEN "SiteSettings"."address" = '' THEN EXCLUDED."address" ELSE "SiteSettings"."address" END,
      "mapsHref" = CASE WHEN "SiteSettings"."mapsHref" = '' THEN EXCLUDED."mapsHref" ELSE "SiteSettings"."mapsHref" END,
      "directionsHref" = CASE WHEN "SiteSettings"."directionsHref" = '' THEN EXCLUDED."directionsHref" ELSE "SiteSettings"."directionsHref" END,
      "mapsEmbedSrc" = CASE WHEN "SiteSettings"."mapsEmbedSrc" = '' THEN EXCLUDED."mapsEmbedSrc" ELSE "SiteSettings"."mapsEmbedSrc" END,
      "heroEyebrow" = CASE WHEN "SiteSettings"."heroEyebrow" = '' THEN EXCLUDED."heroEyebrow" ELSE "SiteSettings"."heroEyebrow" END,
      "heroTitle" = CASE WHEN "SiteSettings"."heroTitle" = '' THEN EXCLUDED."heroTitle" ELSE "SiteSettings"."heroTitle" END,
      "heroSubtitle" = CASE WHEN "SiteSettings"."heroSubtitle" = '' THEN EXCLUDED."heroSubtitle" ELSE "SiteSettings"."heroSubtitle" END,
      "highlight1" = CASE WHEN "SiteSettings"."highlight1" = '' THEN EXCLUDED."highlight1" ELSE "SiteSettings"."highlight1" END,
      "highlight2" = CASE WHEN "SiteSettings"."highlight2" = '' THEN EXCLUDED."highlight2" ELSE "SiteSettings"."highlight2" END,
      "highlight3" = CASE WHEN "SiteSettings"."highlight3" = '' THEN EXCLUDED."highlight3" ELSE "SiteSettings"."highlight3" END,
      "ownerIntroTitle" = CASE WHEN "SiteSettings"."ownerIntroTitle" = '' THEN EXCLUDED."ownerIntroTitle" ELSE "SiteSettings"."ownerIntroTitle" END,
      "ownerIntroSubtitle" = CASE WHEN "SiteSettings"."ownerIntroSubtitle" = '' THEN EXCLUDED."ownerIntroSubtitle" ELSE "SiteSettings"."ownerIntroSubtitle" END
  `;
  console.log("SiteSettings ready (Tech Master).");

  // Create default admin only if none exists — never wipe production credentials.
  const email = "admin@gmail.com";
  const password = "admin@123";
  const existingAdmins = await sql`SELECT COUNT(*)::int AS count FROM "AdminUser"`;
  const adminCount = Number(existingAdmins[0]?.count || 0);
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(password, 12);
    const adminId = "admin_" + Date.now();
    await sql`
      INSERT INTO "AdminUser" ("id", "email", "passwordHash", "createdAt", "updatedAt")
      VALUES (${adminId}, ${email}, ${passwordHash}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `;
    console.log("Admin created:", email);
  } else {
    console.log("Skipped admin seed —", adminCount, "already exist.");
  }

  const teamSeed = [
    ["Khizar Hayat", "Owner · Tech Master", "/images/team/team-owner.jpg", true, 0],
    ["Ali", "Laptop & Mobile Technician", "/images/team/team-tech-1.jpg", false, 1],
    ["Hassan", "Customer Support", "/images/team/team-sales-1.jpg", false, 2],
    ["Usman", "Hardware Specialist", "/images/team/team-repair-1.jpg", false, 3],
  ];
  const existingTeam = await sql`SELECT COUNT(*)::int AS count FROM "TeamMember"`;
  const teamCount = Number(existingTeam[0]?.count || 0);
  if (teamCount === 0) {
    for (let i = 0; i < teamSeed.length; i++) {
      const [name, role, image, isOwner, sortOrder] = teamSeed[i];
      const id = "team_" + Date.now() + "_" + i;
      await sql`
        INSERT INTO "TeamMember" ("id", "name", "role", "image", "isOwner", "sortOrder", "active")
        VALUES (${id}, ${name}, ${role}, ${image}, ${isOwner}, ${sortOrder}, true)
      `;
    }
    console.log("Seeded", teamSeed.length, "team members.");
  } else {
    console.log("Skipped team seed —", teamCount, "already exist.");
  }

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
