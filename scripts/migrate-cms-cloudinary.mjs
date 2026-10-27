/**
 * 1) Ensure schema columns
 * 2) Seed SiteSettings from defaults (if missing)
 * 3) Upload local team / product / CMS images to Cloudinary and save URLs in DB
 *
 * Usage: node --env-file=.env scripts/migrate-cms-cloudinary.mjs
 */
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { neon } from "@neondatabase/serverless";
import { v2 as cloudinary } from "cloudinary";

const root = fileURLToPath(new URL("..", import.meta.url));

function loadLocalEnv() {
  try {
    const text = readFileSync(join(root, ".env"), "utf8");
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
    /* ignore */
  }
}

loadLocalEnv();

const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error("Cloudinary env vars missing");
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

const sql = neon(databaseUrl);
const uploadCache = new Map();

async function uploadFile(absPath, folder) {
  if (uploadCache.has(absPath)) return uploadCache.get(absPath);
  const url = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        use_filename: true,
        unique_filename: true,
        overwrite: false,
      },
      (error, result) => {
        if (error || !result?.secure_url) reject(error || new Error("upload failed"));
        else resolve(result.secure_url);
      },
    );
    createReadStream(absPath).pipe(stream);
  });
  uploadCache.set(absPath, url);
  return url;
}

async function resolveImage(pathOrUrl, folder) {
  if (!pathOrUrl) return pathOrUrl;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  if (!pathOrUrl.startsWith("/images/")) return pathOrUrl;
  const abs = join(root, "public", pathOrUrl.replace(/^\//, ""));
  if (!existsSync(abs)) {
    console.warn("Missing local image", pathOrUrl);
    return pathOrUrl;
  }
  const url = await uploadFile(abs, folder);
  await new Promise((r) => setTimeout(r, 150));
  return url;
}

function listImages(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...listImages(full));
    else if (/\.(jpe?g|png|webp|gif)$/i.test(name)) out.push(full);
  }
  return out;
}

function safeParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const defaults = {
  name: "786 Laptop House",
  shortName: "786Laptops",
  tagline: "Laptops, Computers, LED TVs — Sales & Service",
  description:
    "Buy and sell laptops, computers and LED TVs, with accessories, spare parts and guaranteed repair service at 786 Laptop House, Block No. 8, Computer Market, Khanewal.",
  phone1: "0313-6109002",
  phone2: "0317-6468109",
  phone3: "0301-0786567",
  whatsappNumber: "0317-6468109",
  address: "Block No. 8, Computer Market, Khanewal, Punjab",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan&z=17&output=embed",
  heroEyebrow: "786 COMPUTER · KHANEWAL",
  heroTitle: "Laptop House",
  heroSubtitle:
    "Buy and sell computers, laptops and LED TVs. Accessories, spare parts and guaranteed repair service at Computer Market, Khanewal.",
  highlight1: "Laptops, computers & LED TVs — buy and sell",
  highlight2: "LED TVs available in 32, 40, 55 and 85 inch",
  highlight3: "Guaranteed, satisfaction-focused repair work",
};

const defaultHeroTiles = [
  { src: "/images/laptop-07.jpg", alt: "Laptop on desk", label: "Laptops", wide: true },
  { src: "/images/feat-led-42.jpg", alt: "LED television", label: "LED TVs", wide: false },
  { src: "/images/pc-06.jpg", alt: "Desktop computer", label: "PCs", wide: false },
];

const defaultServiceCards = [
  {
    title: "Laptop & PC Repair",
    copy: "Diagnosis, board work, screen service and guaranteed repairs.",
    image: "/images/svc-repair-board-ai.jpg",
    href: "/services",
  },
  {
    title: "LED TV Repair",
    copy: "Ask about display inspection and service before you visit.",
    image: "/images/service-repair-display.jpg",
    href: "/services",
  },
  {
    title: "Windows Installation",
    copy: "Fresh Windows setup, drivers and essential software.",
    image: "/images/svc-windows-install-ai.jpg",
    href: "/services",
  },
  {
    title: "Software & Drivers",
    copy: "Office apps, drivers, updates and shop-side software help.",
    image: "/images/svc-software-setup-ai.jpg",
    href: "/services",
  },
];

const defaultCategoryCards = [
  {
    name: "Desktop Computers",
    href: "/computers",
    copy: "Desktop systems, towers and complete PC setups.",
    image: "/images/pc-06.jpg",
    accent: "accent-navy",
  },
  {
    name: "Laptops",
    href: "/laptops",
    copy: "New and used laptop choices for work and study.",
    image: "/images/laptop-07.jpg",
    accent: "accent-gold",
  },
  {
    name: "LED TVs",
    href: "/displays",
    copy: "32, 40, 55 and 85-inch LED TV options.",
    image: "/images/feat-led-42.jpg",
    accent: "accent-cyan",
  },
  {
    name: "Accessories",
    href: "/accessories",
    copy: "Keyboards, mice, audio, cables and more.",
    image: "/images/feat-keyboard-mouse.jpg",
    accent: "accent-navy",
  },
  {
    name: "Spare Parts",
    href: "/spare-parts",
    copy: "Components and replacement parts for computers.",
    image: "/images/feat-motherboard.jpg",
    accent: "accent-gold",
  },
  {
    name: "Repair & Software",
    href: "/services",
    copy: "Repairs, Windows install, drivers and software setup.",
    image: "/images/svc-windows-install-ai.jpg",
    accent: "accent-cyan",
  },
];

const defaultServiceGalleries = [
  {
    id: "laptop",
    label: "Laptop Service",
    hint: "Laptop inspection, servicing and repair.",
    images: [
      { name: "Laptop Service", image: "/images/service-repair-laptop.jpg" },
      { name: "Screen Repair Work", image: "/images/svc-repair-screen-ai.jpg" },
      { name: "Board-Level Repair", image: "/images/svc-repair-board-ai.jpg" },
      { name: "Laptop Hardware Work", image: "/images/svc-broken-laptop-01.jpg" },
      { name: "Laptop Spare Parts", image: "/images/svc-spares-02.jpg" },
      { name: "Maintenance Work", image: "/images/svc-maintain-01.jpg" },
    ],
  },
  {
    id: "desktop",
    label: "Desktop Repair",
    hint: "PC inspection, diagnosis and repair work.",
    images: [
      { name: "Desktop Repair", image: "/images/service-repair-desktop.jpg" },
      { name: "Opened PC Repair", image: "/images/svc-broken-pc-01.jpg" },
      { name: "Board Diagnosis", image: "/images/svc-board-01.jpg" },
      { name: "Board-Level Work", image: "/images/svc-repair-board-ai.jpg" },
      { name: "PSU Testing", image: "/images/svc-psu-test-01.jpg" },
      { name: "Cleaning & Maintenance", image: "/images/svc-clean-01.jpg" },
    ],
  },
  {
    id: "display",
    label: "LED TV Repair",
    hint: "Display inspection and service enquiries.",
    images: [
      { name: "Display Repair", image: "/images/service-repair-display.jpg" },
      { name: "LED / LCD Workshop", image: "/images/svc-display-01.jpg" },
      { name: "Display Service", image: "/images/display-32.jpg" },
      { name: "TV Service Support", image: "/images/category-displays.jpg" },
    ],
  },
  {
    id: "software",
    label: "Windows & Software",
    hint: "Windows install, drivers, office and software setup.",
    images: [
      { name: "Windows Installation", image: "/images/svc-windows-install-ai.jpg" },
      { name: "Software & Drivers Setup", image: "/images/svc-software-setup-ai.jpg" },
      { name: "Setup Support", image: "/images/service-setup-support.jpg" },
      { name: "Desk Installation", image: "/images/svc-setup-01.jpg" },
    ],
  },
  {
    id: "spares",
    label: "Spare Parts",
    hint: "Hardware and replacement parts.",
    images: [
      { name: "Spare Parts Layout", image: "/images/svc-spares-01.jpg" },
      { name: "Laptop Spares", image: "/images/svc-spares-02.jpg" },
      { name: "RAM Modules", image: "/images/feat-ram.jpg" },
      { name: "SSD Storage", image: "/images/feat-storage.jpg" },
      { name: "HDD Drive", image: "/images/part-hdd.jpg" },
      { name: "DVD Drive", image: "/images/part-dvd.jpg" },
      { name: "Motherboard", image: "/images/feat-motherboard.jpg" },
      { name: "GPU Card", image: "/images/feat-gpu.jpg" },
    ],
  },
  {
    id: "tools",
    label: "Repair Tools",
    hint: "Workshop tools used for service work.",
    images: [
      { name: "Repair Tools", image: "/images/svc-tools-01.jpg" },
      { name: "Precision Toolkit", image: "/images/svc-tools-02.jpg" },
      { name: "Board Work Tools", image: "/images/svc-board-01.jpg" },
      { name: "PSU Test Setup", image: "/images/svc-psu-test-01.jpg" },
      { name: "Cleaning Tools", image: "/images/svc-clean-01.jpg" },
    ],
  },
  {
    id: "setup",
    label: "Setup & Support",
    hint: "Computer setup and maintenance enquiries.",
    images: [
      { name: "Setup Support", image: "/images/service-setup-support.jpg" },
      { name: "Desk Installation", image: "/images/svc-setup-01.jpg" },
      { name: "Maintenance", image: "/images/svc-maintain-01.jpg" },
      { name: "Full Desktop Kit", image: "/images/pc-02.jpg" },
    ],
  },
];

const teamSeed = [
  {
    name: "Owner",
    role: "Owner · 786 Laptop House",
    file: "team/team-owner.jpg",
    isOwner: true,
    sortOrder: 0,
  },
  {
    name: "Sales Lead",
    role: "Sales & Customer Support",
    file: "team/team-sales-1.jpg",
    isOwner: false,
    sortOrder: 1,
  },
  {
    name: "Tech Specialist",
    role: "Laptop & PC Technician",
    file: "team/team-tech-1.jpg",
    isOwner: false,
    sortOrder: 2,
  },
  {
    name: "Repair Expert",
    role: "Hardware Repair",
    file: "team/team-repair-1.jpg",
    isOwner: false,
    sortOrder: 3,
  },
];

function needsCloudinary(list, getPath) {
  if (!Array.isArray(list) || list.length === 0) return true;
  return list.some((item) => String(getPath(item) || "").startsWith("/images/"));
}

async function main() {
  console.log("Ensuring SiteSettings JSON columns…");
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "heroTiles" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "categoryCards" TEXT NOT NULL DEFAULT '[]'`;
  await sql`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "serviceGalleries" TEXT NOT NULL DEFAULT '[]'`;

  console.log("Seeding SiteSettings…");
  const existingSettings = await sql`SELECT id FROM "SiteSettings" WHERE id = 'default' LIMIT 1`;
  if (!existingSettings.length) {
    await sql`
      INSERT INTO "SiteSettings" (
        id, name, "shortName", tagline, description,
        phone1, phone2, phone3, "whatsappNumber", address,
        "mapsHref", "directionsHref", "mapsEmbedSrc",
        "heroEyebrow", "heroTitle", "heroSubtitle",
        highlight1, highlight2, highlight3, "serviceCards",
        "heroTiles", "categoryCards", "serviceGalleries"
      ) VALUES (
        'default', ${defaults.name}, ${defaults.shortName}, ${defaults.tagline}, ${defaults.description},
        ${defaults.phone1}, ${defaults.phone2}, ${defaults.phone3}, ${defaults.whatsappNumber}, ${defaults.address},
        ${defaults.mapsHref}, ${defaults.directionsHref}, ${defaults.mapsEmbedSrc},
        ${defaults.heroEyebrow}, ${defaults.heroTitle}, ${defaults.heroSubtitle},
        ${defaults.highlight1}, ${defaults.highlight2}, ${defaults.highlight3}, '[]',
        '[]', '[]', '[]'
      )
    `;
    console.log("SiteSettings created");
  } else {
    console.log("SiteSettings already exists — leave core fields as-is");
  }

  const teamCount = await sql`SELECT COUNT(*)::int AS c FROM "TeamMember"`;
  if ((teamCount[0]?.c || 0) === 0) {
    console.log("Uploading team images to Cloudinary…");
    for (const member of teamSeed) {
      const abs = join(root, "public", "images", member.file);
      if (!existsSync(abs)) {
        console.warn("Missing", member.file);
        continue;
      }
      const url = await uploadFile(abs, "786-laptops/team");
      const id = `team_${Date.now()}_${member.sortOrder}`;
      await sql`
        INSERT INTO "TeamMember" (id, name, role, image, "isOwner", "sortOrder", active)
        VALUES (${id}, ${member.name}, ${member.role}, ${url}, ${member.isOwner}, ${member.sortOrder}, true)
      `;
      console.log("Team:", member.name, "→", url);
      await new Promise((r) => setTimeout(r, 250));
    }
  } else {
    console.log(`Team already has ${teamCount[0].c} rows — skip seed`);
  }

  console.log("Migrating local product images to Cloudinary (where image starts with /images/)…");
  const products = await sql`SELECT id, image FROM "Product" WHERE image LIKE '/images/%'`;
  let migrated = 0;
  for (const product of products) {
    const rel = product.image.replace(/^\//, "");
    const abs = join(root, "public", rel);
    if (!existsSync(abs)) {
      console.warn("Skip missing file", product.image);
      continue;
    }
    const url = await uploadFile(abs, "786-laptops/products");
    await sql`UPDATE "Product" SET image = ${url} WHERE id = ${product.id}`;
    migrated += 1;
    console.log("Product image", product.id, "→ Cloudinary");
    await new Promise((r) => setTimeout(r, 200));
  }
  console.log(`Migrated ${migrated} product images`);

  const settingsRows = await sql`
    SELECT "serviceCards", "heroTiles", "categoryCards", "serviceGalleries"
    FROM "SiteSettings" WHERE id = 'default' LIMIT 1
  `;
  const row = settingsRows[0] || {
    serviceCards: "[]",
    heroTiles: "[]",
    categoryCards: "[]",
    serviceGalleries: "[]",
  };

  let serviceCards = safeParse(row.serviceCards, []);
  let heroTiles = safeParse(row.heroTiles, []);
  let categoryCards = safeParse(row.categoryCards, []);
  let serviceGalleries = safeParse(row.serviceGalleries, []);

  if (needsCloudinary(serviceCards, (i) => i.image)) {
    console.log("Uploading service cards…");
    const source = serviceCards.length ? serviceCards : defaultServiceCards;
    serviceCards = [];
    for (const card of source) {
      serviceCards.push({
        ...card,
        image: await resolveImage(card.image, "786-laptops/site"),
      });
    }
  }

  if (needsCloudinary(heroTiles, (i) => i.src)) {
    console.log("Uploading hero tiles…");
    const source = heroTiles.length ? heroTiles : defaultHeroTiles;
    heroTiles = [];
    for (const tile of source) {
      heroTiles.push({
        ...tile,
        src: await resolveImage(tile.src, "786-laptops/site"),
      });
    }
  }

  if (needsCloudinary(categoryCards, (i) => i.image)) {
    console.log("Uploading category cards…");
    const source = categoryCards.length ? categoryCards : defaultCategoryCards;
    categoryCards = [];
    for (const card of source) {
      categoryCards.push({
        ...card,
        image: await resolveImage(card.image, "786-laptops/site"),
      });
    }
  }

  const galleryNeedsUpload =
    !serviceGalleries.length ||
    serviceGalleries.some((g) => (g.images || []).some((img) => String(img.image || "").startsWith("/images/")));
  if (galleryNeedsUpload) {
    console.log("Uploading service galleries…");
    const source = serviceGalleries.length ? serviceGalleries : defaultServiceGalleries;
    serviceGalleries = [];
    for (const gallery of source) {
      const images = [];
      for (const img of gallery.images || []) {
        images.push({
          name: img.name,
          image: await resolveImage(img.image, "786-laptops/site"),
        });
      }
      serviceGalleries.push({ ...gallery, images });
    }
  }

  await sql`
    UPDATE "SiteSettings"
    SET
      "serviceCards" = ${JSON.stringify(serviceCards)},
      "heroTiles" = ${JSON.stringify(heroTiles)},
      "categoryCards" = ${JSON.stringify(categoryCards)},
      "serviceGalleries" = ${JSON.stringify(serviceGalleries)}
    WHERE id = 'default'
  `;
  console.log("SiteSettings CMS image JSON updated");

  const imagesRoot = join(root, "public", "images");
  const all = listImages(imagesRoot);
  console.log(`Local public/images files available: ${all.length} (new admin uploads always go to Cloudinary)`);
  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
