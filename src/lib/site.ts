export const site = {
  /** Matches shop card: لیپ ٹاپ ہاؤس / 786 کمپیوٹر (domain may still be 786laptops) */
  name: "786 Laptop House",
  shortName: "786Laptops",
  tagline: "Laptops, Computers, LED TVs — Sales & Service",
  description:
    "Buy and sell laptops, computers and LED TVs, with accessories, spare parts and guaranteed repair service at 786 Laptop House, Block No. 8, Computer Market, Khanewal.",
  phones: [
    { number: "0313-6109002", href: "tel:+923136109002", label: "Call" },
    { number: "0317-6468109", href: "tel:+923176468109", label: "Call / WhatsApp", whatsapp: true },
    { number: "0301-0786567", href: "tel:+923010786567", label: "Call" },
  ],
  phone: "0313-6109002",
  phoneHref: "tel:+923136109002",
  whatsappNumber: "0317-6468109",
  whatsappHref: "https://wa.me/923176468109",
  address: "Block No. 8, Computer Market, Khanewal, Punjab",
  /** Text search so Google resolves Computer Market Block 8 (not a wrong Plus Code pin). */
  mapPlace: "Block No. 8, Computer Market, Khanewal, Punjab, Pakistan",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Block+No.+8%2C+Computer+Market%2C+Khanewal%2C+Punjab%2C+Pakistan&z=17&output=embed",
  highlights: [
    "Laptops, computers & LED TVs — buy and sell",
    "LED TVs available in 32, 40, 55 and 85 inch",
    "Guaranteed, satisfaction-focused repair work",
  ],
  ledSizes: ["32\"", "40\"", "55\"", "85\""],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Computers", href: "/computers" },
  { label: "Laptops", href: "/laptops" },
  { label: "LED TVs", href: "/displays" },
  { label: "Accessories", href: "/accessories" },
  { label: "Spare Parts", href: "/spare-parts" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type GalleryItem = {
  id?: string;
  name: string;
  image: string;
  description?: string;
  quantity?: number;
  price?: number;
  href?: string;
};

/** Assumed starter prices (PKR) — admin can update anytime from /admin. */
export const televisionSizes: GalleryItem[] = [
  {
    name: '32" LED TV',
    description: "Compact screen for bedrooms, shops and everyday viewing.",
    image: "/images/display-32.jpg",
    price: 32000,
    quantity: 4,
  },
  {
    name: '40" LED TV',
    description: "Versatile size for relaxed viewing at home.",
    image: "/images/display-42.jpg",
    price: 48000,
    quantity: 3,
  },
  {
    name: '55" LED TV',
    description: "Larger screen for an immersive living-room setup.",
    image: "/images/display-50.jpg",
    price: 85000,
    quantity: 2,
  },
  {
    name: '85" LED TV',
    description: "Ask the store about availability of this extra-large size.",
    image: "/images/feat-led-50.jpg",
    price: 185000,
    quantity: 1,
  },
];

export const laptopGallery: GalleryItem[] = [
  { name: "Business Laptop", image: "/images/category-laptop.jpg", description: "Ask for current business models and specs.", price: 72000, quantity: 3 },
  { name: "Everyday Laptop", image: "/images/feat-laptop-everyday.jpg", description: "Study, office and daily use options.", price: 55000, quantity: 5 },
  { name: "Slim Notebook", image: "/images/laptop-01.jpg", description: "Lightweight styles — call for stock.", price: 68000, quantity: 2 },
  { name: "Office Laptop", image: "/images/laptop-03.jpg", description: "Reliable picks for work and study.", price: 62000, quantity: 4 },
  { name: "Student Laptop", image: "/images/laptop-06.jpg", description: "Budget-friendly options for students.", price: 42000, quantity: 6 },
  { name: "Performance Laptop", image: "/images/laptop-08.jpg", description: "Ask about higher-spec configurations.", price: 95000, quantity: 2 },
  { name: "Work Laptop", image: "/images/laptop-05.jpg", description: "Ready for everyday productivity.", price: 58000, quantity: 3 },
  { name: "Laptop Bundle", image: "/images/laptop-07.jpg", description: "Laptop with accessories — ask in store.", price: 65000, quantity: 2 },
];

export const pcGallery: GalleryItem[] = [
  { name: "Desktop Setup", image: "/images/category-desktop.jpg", description: "Complete PC setups for home and office.", price: 55000, quantity: 3 },
  { name: "Workstation", image: "/images/hero-workstation.jpg", description: "Desktop systems built for daily work.", price: 78000, quantity: 2 },
  { name: "PC Tower", image: "/images/pc-01.jpg", description: "Towers ready for custom builds.", price: 45000, quantity: 4 },
  { name: "Full Desktop Kit", image: "/images/pc-02.jpg", description: "Monitor, tower and essentials.", price: 65000, quantity: 3 },
  { name: "Office Desktop", image: "/images/pc-05.jpg", description: "Reliable systems for shops and offices.", price: 52000, quantity: 4 },
  { name: "Monitor + Tower", image: "/images/pc-06.jpg", description: "Ask about available desktop packages.", price: 58000, quantity: 3 },
  { name: "PC Case", image: "/images/feat-pc-case.jpg", description: "Cases and upgrade-ready systems.", price: 8500, quantity: 8 },
];

export const accessoryGallery: GalleryItem[] = [
  { name: "Keyboard", image: "/images/acc-keyboard.jpg", price: 1200, quantity: 15 },
  { name: "Mouse", image: "/images/acc-mouse.jpg", price: 800, quantity: 20 },
  { name: "Keyboard & Mouse Set", image: "/images/feat-keyboard-mouse.jpg", price: 1800, quantity: 12 },
  { name: "Headset", image: "/images/feat-headset.jpg", price: 2500, quantity: 10 },
  { name: "Speakers", image: "/images/feat-speakers.jpg", price: 3200, quantity: 8 },
  { name: "Cables & Adapters", image: "/images/feat-cables.jpg", price: 500, quantity: 25 },
  { name: "Accessories Bundle", image: "/images/category-accessories.jpg", price: 4500, quantity: 6 },
];

export const sparePartsGallery: GalleryItem[] = [
  { name: "RAM / Memory", image: "/images/feat-ram.jpg", price: 4500, quantity: 10 },
  { name: "SSD Storage", image: "/images/feat-storage.jpg", price: 6500, quantity: 8 },
  { name: "Hard Disk (HDD)", image: "/images/part-hdd.jpg", price: 5500, quantity: 7 },
  { name: "DVD / Optical Drive", image: "/images/part-dvd.jpg", price: 2800, quantity: 5 },
  { name: "GPU / Graphics", image: "/images/feat-gpu.jpg", price: 22000, quantity: 3 },
  { name: "Motherboard & CPU", image: "/images/feat-motherboard.jpg", price: 18500, quantity: 4 },
  { name: "Power Supply & Cooling", image: "/images/feat-psu-cooling.jpg", price: 4500, quantity: 6 },
  { name: "Laptop Spare Parts", image: "/images/spare-laptop-parts.jpg", price: 3500, quantity: 9 },
];

export const categories = [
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
] as const;

export const products = [
  {
    category: "COMPUTERS",
    name: "Desktop Computers",
    copy: "Desktop systems, towers and complete PC setups.",
    image: "/images/pc-06.jpg",
    href: "/computers",
  },
  {
    category: "LAPTOPS",
    name: "Laptops",
    copy: "New and used laptop choices for work and study.",
    image: "/images/laptop-07.jpg",
    href: "/laptops",
  },
  {
    category: "LED TVs",
    name: "LED TVs",
    copy: "LED TV options in 32, 40, 55 and 85 inch.",
    image: "/images/feat-led-42.jpg",
    href: "/displays",
  },
  {
    category: "ACCESSORIES",
    name: "Computer Accessories",
    copy: "Keyboards, mice, audio, cables and more.",
    image: "/images/feat-keyboard-mouse.jpg",
    href: "/accessories",
  },
  {
    category: "SPARE PARTS",
    name: "Computer Spare Parts",
    copy: "Components and replacement parts for computers.",
    image: "/images/feat-motherboard.jpg",
    href: "/spare-parts",
  },
] as const;

export const featuredCategories = products;

export type ServiceCategoryId =
  | "desktop"
  | "laptop"
  | "display"
  | "software"
  | "spares"
  | "tools"
  | "setup";

export type ServiceCategory = {
  id: ServiceCategoryId;
  label: string;
  hint: string;
  images: GalleryItem[];
};

export const serviceCategories: ServiceCategory[] = [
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

/**
 * Team showcase on the landing page.
 * Owner stays centered. Edit name / role (specialty) / image path here.
 * Put photos in /public/images/team/ — images are shown with object-contain (safe for any upload crop).
 */
export type TeamMember = {
  /** Display name */
  name: string;
  /** Specialty / role under the name */
  role: string;
  /** Path under /public, e.g. /images/team/owner.jpg */
  image: string;
  /** Marks the owner card (kept in center of the coverflow) */
  isOwner?: boolean;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Owner",
    role: "Owner · 786 Laptop House",
    image: "/images/team/team-owner.jpg",
    isOwner: true,
  },
  {
    name: "Sales Lead",
    role: "Sales & Customer Support",
    image: "/images/team/team-sales-1.jpg",
  },
  {
    name: "Tech Specialist",
    role: "Laptop & PC Technician",
    image: "/images/team/team-tech-1.jpg",
  },
  {
    name: "Repair Expert",
    role: "Hardware Repair",
    image: "/images/team/team-repair-1.jpg",
  },
];

/** Home / services highlight cards for repair + software. */
export const serviceHighlights = [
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
] as const;
