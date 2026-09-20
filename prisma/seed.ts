import { PrismaClient, ProductCategory } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const seedProducts: Array<{
  name: string;
  description?: string;
  image: string;
  category: ProductCategory;
  sortOrder: number;
}> = [
  // Laptops
  { name: "Professional Laptop", image: "/images/category-laptop.jpg", category: "LAPTOPS", sortOrder: 1 },
  { name: "Everyday Laptop", image: "/images/feat-laptop-everyday.jpg", category: "LAPTOPS", sortOrder: 2 },
  { name: "Slim Ultrabook", image: "/images/laptop-01.jpg", category: "LAPTOPS", sortOrder: 3 },
  { name: "Closed Laptop", image: "/images/laptop-02.jpg", category: "LAPTOPS", sortOrder: 4 },
  { name: "Business Laptop", image: "/images/laptop-03.jpg", category: "LAPTOPS", sortOrder: 5 },
  { name: "Keyboard View", image: "/images/laptop-04.jpg", category: "LAPTOPS", sortOrder: 6 },
  { name: "Work Laptop", image: "/images/laptop-05.jpg", category: "LAPTOPS", sortOrder: 7 },
  { name: "Student Laptop", image: "/images/laptop-06.jpg", category: "LAPTOPS", sortOrder: 8 },
  { name: "Laptop with Mouse", image: "/images/laptop-07.jpg", category: "LAPTOPS", sortOrder: 9 },
  { name: "Performance Laptop", image: "/images/laptop-08.jpg", category: "LAPTOPS", sortOrder: 10 },
  // Computers
  { name: "Desktop Setup", image: "/images/category-desktop.jpg", category: "COMPUTERS", sortOrder: 1 },
  { name: "Workstation", image: "/images/hero-workstation.jpg", category: "COMPUTERS", sortOrder: 2 },
  { name: "PC Tower", image: "/images/pc-01.jpg", category: "COMPUTERS", sortOrder: 3 },
  { name: "Full Desktop Kit", image: "/images/pc-02.jpg", category: "COMPUTERS", sortOrder: 4 },
  { name: "All-in-One Style", image: "/images/pc-03.jpg", category: "COMPUTERS", sortOrder: 5 },
  { name: "Glass Side Panel PC", image: "/images/pc-04.jpg", category: "COMPUTERS", sortOrder: 6 },
  { name: "Office Desktop", image: "/images/pc-05.jpg", category: "COMPUTERS", sortOrder: 7 },
  { name: "Monitor + Tower", image: "/images/pc-06.jpg", category: "COMPUTERS", sortOrder: 8 },
  { name: "PC Case", image: "/images/feat-pc-case.jpg", category: "COMPUTERS", sortOrder: 9 },
  // Accessories
  { name: "Keyboard", image: "/images/acc-keyboard.jpg", category: "ACCESSORIES", sortOrder: 1 },
  { name: "Mouse", image: "/images/acc-mouse.jpg", category: "ACCESSORIES", sortOrder: 2 },
  { name: "Keyboard & Mouse Set", image: "/images/feat-keyboard-mouse.jpg", category: "ACCESSORIES", sortOrder: 3 },
  { name: "Headset", image: "/images/feat-headset.jpg", category: "ACCESSORIES", sortOrder: 4 },
  { name: "Speakers", image: "/images/feat-speakers.jpg", category: "ACCESSORIES", sortOrder: 5 },
  { name: "Cables & Adapters", image: "/images/feat-cables.jpg", category: "ACCESSORIES", sortOrder: 6 },
  { name: "Accessories Bundle", image: "/images/category-accessories.jpg", category: "ACCESSORIES", sortOrder: 7 },
  // Spare parts
  { name: "RAM / Memory", image: "/images/feat-ram.jpg", category: "SPARE_PARTS", sortOrder: 1 },
  { name: "SSD Storage", image: "/images/feat-storage.jpg", category: "SPARE_PARTS", sortOrder: 2 },
  { name: "Hard Disk (HDD)", image: "/images/part-hdd.jpg", category: "SPARE_PARTS", sortOrder: 3 },
  { name: "DVD / Optical Drive", image: "/images/part-dvd.jpg", category: "SPARE_PARTS", sortOrder: 4 },
  { name: "GPU / Graphics", image: "/images/feat-gpu.jpg", category: "SPARE_PARTS", sortOrder: 5 },
  { name: "Motherboard & CPU", image: "/images/feat-motherboard.jpg", category: "SPARE_PARTS", sortOrder: 6 },
  { name: "Power Supply & Cooling", image: "/images/feat-psu-cooling.jpg", category: "SPARE_PARTS", sortOrder: 7 },
  { name: "Laptop Spare Parts", image: "/images/spare-laptop-parts.jpg", category: "SPARE_PARTS", sortOrder: 8 },
  { name: "Components Mix", image: "/images/category-components.jpg", category: "SPARE_PARTS", sortOrder: 9 },
  // Displays
  {
    name: '32" LED / LCD',
    description: "A practical smaller screen for bedrooms, shops and everyday viewing.",
    image: "/images/display-32.jpg",
    category: "DISPLAYS",
    sortOrder: 1,
  },
  {
    name: '42" LED / LCD',
    description: "A balanced mid-size display for living rooms and offices.",
    image: "/images/display-42.jpg",
    category: "DISPLAYS",
    sortOrder: 2,
  },
  {
    name: '50" LED / LCD',
    description: "A larger screen option for bigger rooms — ask for current stock.",
    image: "/images/display-50.jpg",
    category: "DISPLAYS",
    sortOrder: 3,
  },
];

async function main() {
  const email = "zeeshanlaptop35@gmail.com";
  const password = "Zeeshan@xyz123";
  const passwordHash = await bcrypt.hash(password, 12);

  let lastError: unknown;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      await prisma.adminUser.upsert({
        where: { email },
        update: { passwordHash },
        create: { email, passwordHash },
      });
      console.log(`Admin saved (bcrypt): ${email}`);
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
        active: true,
      })),
    });
    console.log(`Seeded ${seedProducts.length} products.`);
  } else {
    console.log(`Skipped product seed — ${existing} products already exist.`);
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
