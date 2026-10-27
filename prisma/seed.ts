import { PrismaClient, ProductCategory } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  accessoryGallery,
  laptopGallery,
  pcGallery,
  sparePartsGallery,
  televisionSizes,
  type GalleryItem,
} from "../src/lib/site";

const prisma = new PrismaClient();

function seedCategory(category: ProductCategory, items: GalleryItem[]) {
  return items.map((item, index) => ({
    name: item.name,
    description: item.description ?? "",
    image: item.image,
    category,
    sortOrder: index + 1,
    price: item.price && item.price > 0 ? item.price : 0,
    quantity: item.quantity && item.quantity > 0 ? item.quantity : 0,
  }));
}

const seedProducts = [
  ...seedCategory("LAPTOPS", laptopGallery),
  ...seedCategory("COMPUTERS", pcGallery),
  ...seedCategory("ACCESSORIES", accessoryGallery),
  ...seedCategory("SPARE_PARTS", sparePartsGallery),
  ...seedCategory("DISPLAYS", televisionSizes),
];

async function main() {
  // Bootstrap credentials live in DB only (not used at runtime from .env).
  const email = "admin@gmail.com";
  const password = "admin@123";
  const passwordHash = await bcrypt.hash(password, 12);

  let lastError: unknown;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const existing = await prisma.adminUser.findFirst({ orderBy: { createdAt: "asc" } });
      if (existing) {
        await prisma.adminUser.update({
          where: { id: existing.id },
          data: { email, passwordHash },
        });
        // Remove any leftover extra admin rows so login stays single-account.
        await prisma.adminUser.deleteMany({ where: { id: { not: existing.id } } });
      } else {
        await prisma.adminUser.create({ data: { email, passwordHash } });
      }
      console.log(`Admin saved in DB (bcrypt): ${email}`);
      lastError = null;
      break;
    } catch (error) {
      lastError = error;
      console.warn(`Admin seed attempt ${attempt}/5 failed, retrying…`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  if (lastError) throw lastError;

  const existing = await prisma.product.count();
  if (existing === 0) {
    await prisma.product.createMany({
      data: seedProducts.map((p) => ({
        name: p.name,
        description: p.description ?? "",
        image: p.image,
        category: p.category,
        sortOrder: p.sortOrder,
        price: p.price,
        quantity: p.quantity,
        active: true,
      })),
    });
    console.log(`Seeded ${seedProducts.length} products.`);
  } else {
    // Fill assumed prices/qty on sale products that still have 0 (admin can edit later)
    let updated = 0;
    for (const item of seedProducts) {
      if (!item.price) continue;
      const result = await prisma.product.updateMany({
        where: {
          active: true,
          price: 0,
          OR: [{ name: item.name }, { image: item.image }],
        },
        data: {
          price: item.price,
          ...(item.quantity > 0 ? { quantity: item.quantity } : {}),
        },
      });
      updated += result.count;
    }

    const categoryDefaults: Record<ProductCategory, { price: number; quantity: number }> = {
      LAPTOPS: { price: 55000, quantity: 3 },
      COMPUTERS: { price: 52000, quantity: 3 },
      DISPLAYS: { price: 45000, quantity: 2 },
      ACCESSORIES: { price: 1500, quantity: 10 },
      SPARE_PARTS: { price: 4500, quantity: 5 },
    };
    for (const [category, defaults] of Object.entries(categoryDefaults) as Array<
      [ProductCategory, { price: number; quantity: number }]
    >) {
      const result = await prisma.product.updateMany({
        where: { active: true, price: 0, category },
        data: defaults,
      });
      updated += result.count;
    }

    console.log(
      `Skipped full product seed — ${existing} products already exist. Updated assumed price on ${updated} zero-price rows.`,
    );
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
