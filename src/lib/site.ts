export const site = {
  name: "Tech Master",
  /** Browser tab title — matches old site: TechMaster (no space). */
  shortName: "TechMaster",
  /** From client business card. */
  ownerName: "Khizar Hayat",
  tagline: "Laptop · Computers · Smartphone · Tablet · Fix",
  description:
    "Tech Master — laptop, computer, phone/tablet and chip-level repair, plus networking and IT solutions. Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad.",
  phones: [
    { number: "0311-7101110", href: "tel:+923117101110", label: "Call / WhatsApp", whatsapp: true },
  ],
  phone: "0311-7101110",
  phoneHref: "tel:+923117101110",
  whatsappNumber: "0311-7101110",
  whatsappHref: "https://wa.me/923117101110",
  email: "info@techmaster.pk",
  emailHref: "mailto:info@techmaster.pk",
  /** Address from client visiting card. */
  address: "Shop #240 Basement, Mobile Market, Main PWD Double Road, Islamabad",
  mapPlace: "Tech Master laptop Repairing | Mobile Repairing, Shop 240, Mobile Market, PWD Sector C, Islamabad",
  /** Official brand logo + visiting card (client assets). */
  logoSrc: "/images/brand/tech-master-logo.png",
  cardSrc: "/images/brand/tech-master-card.jpg",
  /** Real Google Business listing — Shop 240, Mobile Market PWD. */
  mapsHref:
    "https://www.google.com/maps/place/Tech+Master+laptop+Repairing+%7C+Mobile+Repairing/@33.567703,73.1384837,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfed9ac7dd0ffd:0x8563422099b1462a!8m2!3d33.567703!4d73.1384837!16s%2Fg%2F11ssf956pt?entry=ttu",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=33.567703,73.1384837",
  /** Same place pin in embed (cid of the Google profile). */
  mapsEmbedSrc:
    "https://maps.google.com/maps?cid=9628855828732347946&hl=en&z=17&output=embed",
  highlights: [
    "Laptop, computer, phone & tablet repair",
    "Chip-level repair · networking · IT solutions",
    "Shop #240 Basement Mobile Market · PWD Islamabad",
  ],
  ledSizes: ["32\"", "40\"", "55\"", "85\""],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Laptops", href: "/laptops" },
  { label: "Computers", href: "/computers" },
  { label: "Accessories", href: "/accessories" },
  { label: "Spare Parts", href: "/spare-parts" },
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
    image: "/images/tech-master/tv-32.jpg",
    price: 32000,
    quantity: 4,
  },
  {
    name: '40" LED TV',
    description: "Versatile size for relaxed viewing at home.",
    image: "/images/tech-master/tv-40.jpg",
    price: 48000,
    quantity: 3,
  },
  {
    name: '55" LED TV',
    description: "Larger screen for an immersive living-room setup.",
    image: "/images/tech-master/tv-55.jpg",
    price: 85000,
    quantity: 2,
  },
  {
    name: '85" LED TV',
    description: "Ask the store about availability of this extra-large size.",
    image: "/images/tech-master/tv-85.jpg",
    price: 185000,
    quantity: 1,
  },
];

export const laptopGallery: GalleryItem[] = [
  { name: "Business Laptop", image: "/images/tech-master/laptop-business.jpg", description: "Ask for current business models and specs.", price: 72000, quantity: 3 },
  { name: "Everyday Laptop", image: "/images/tech-master/cat-laptop.jpg", description: "Study, office and daily use options.", price: 55000, quantity: 5 },
  { name: "Gaming Laptop", image: "/images/tech-master/laptop-gaming.jpg", description: "Gaming and performance repairs & sales — ask in store.", price: 95000, quantity: 2 },
  { name: "Office Laptop", image: "/images/tech-master/laptop-office.jpg", description: "Reliable picks for work and study.", price: 62000, quantity: 4 },
  { name: "Student Laptop", image: "/images/tech-master/laptop-student.jpg", description: "Budget-friendly options for students.", price: 42000, quantity: 6 },
  { name: "Slim Notebook", image: "/images/tech-master/laptop-slim.jpg", description: "Lightweight styles — call for stock.", price: 68000, quantity: 2 },
];

export const pcGallery: GalleryItem[] = [
  { name: "Desktop Setup", image: "/images/tech-master/pc-desktop.jpg", description: "Complete PC setups for home and office.", price: 55000, quantity: 3 },
  { name: "Gaming PC", image: "/images/tech-master/pc-gaming.jpg", description: "Custom builds and high-performance systems.", price: 120000, quantity: 2 },
  { name: "Workstation", image: "/images/tech-master/pc-office.jpg", description: "Desktop systems built for daily work.", price: 78000, quantity: 2 },
  { name: "PC Tower", image: "/images/tech-master/pc-tower.jpg", description: "Towers ready for custom builds.", price: 45000, quantity: 4 },
  { name: "Office Desktop", image: "/images/tech-master/cat-desktop.jpg", description: "Reliable systems for shops and offices.", price: 52000, quantity: 4 },
];

export const accessoryGallery: GalleryItem[] = [
  { name: "Keyboard", image: "/images/tech-master/acc-keyboard.jpg", price: 1200, quantity: 15 },
  { name: "Mouse", image: "/images/tech-master/acc-mouse.jpg", price: 800, quantity: 20 },
  { name: "Keyboard & Mouse Set", image: "/images/tech-master/acc-km-set.jpg", price: 1800, quantity: 12 },
  { name: "Headset", image: "/images/tech-master/acc-headset.jpg", price: 2500, quantity: 10 },
  { name: "Speakers", image: "/images/tech-master/acc-speakers.jpg", price: 3200, quantity: 8 },
  { name: "Cables & Adapters", image: "/images/tech-master/acc-cables.jpg", price: 500, quantity: 25 },
  { name: "Accessories Bundle", image: "/images/tech-master/acc-bundle.jpg", price: 4500, quantity: 6 },
];

export const sparePartsGallery: GalleryItem[] = [
  { name: "RAM / Memory", image: "/images/tech-master/spare-ram.jpg", description: "Desktop & laptop memory modules.", price: 4500, quantity: 10 },
  { name: "SSD Storage", image: "/images/tech-master/spare-ssd.jpg", description: "Fast solid-state drives for upgrades.", price: 6500, quantity: 8 },
  { name: "Hard Disk (HDD)", image: "/images/tech-master/spare-hdd.jpg", description: "SATA hard drives for storage.", price: 5500, quantity: 7 },
  { name: "Laptop Screen", image: "/images/tech-master/spare-screen.jpg", description: "Replacement LCD / LED panels.", price: 12000, quantity: 5 },
  { name: "Laptop Battery", image: "/images/tech-master/spare-battery.jpg", description: "Compatible laptop battery packs.", price: 5500, quantity: 6 },
  { name: "Motherboard", image: "/images/tech-master/spare-motherboard.jpg", description: "Boards for laptop & PC repair.", price: 18500, quantity: 4 },
  { name: "GPU / Graphics", image: "/images/tech-master/spare-gpu.jpg", description: "Graphics cards for desktop upgrades.", price: 22000, quantity: 3 },
  { name: "Laptop Charger", image: "/images/tech-master/spare-charger.jpg", description: "Power adapters for common brands.", price: 2500, quantity: 12 },
];

export const categories = [
  {
    name: "All Services",
    href: "/services",
    copy: "Laptop, mobile, LCD, console, network & more.",
    image: "/images/tech-master/svc-laptop-mobile.jpg",
    accent: "accent-cyan",
  },
  {
    name: "Laptops",
    href: "/laptops",
    copy: "Sales support and laptop repair options.",
    image: "/images/tech-master/cat-laptop.jpg",
    accent: "accent-gold",
  },
  {
    name: "Desktop Computers",
    href: "/computers",
    copy: "PC builds, towers and desktop repair.",
    image: "/images/tech-master/cat-computers.jpg",
    accent: "accent-navy",
  },
  {
    name: "Networking & CCTV",
    href: "/services?cat=cctv",
    copy: "Routers, Wi‑Fi, cameras and DVR/NVR help.",
    image: "/images/tech-master/cat-net-cctv.jpg",
    accent: "accent-navy",
  },
  {
    name: "Spare Parts",
    href: "/spare-parts",
    copy: "Components and replacement parts.",
    image: "/images/tech-master/spare-ssd.jpg",
    accent: "accent-gold",
  },
  {
    name: "Home Service",
    href: "/services?cat=home",
    copy: "On-site repair — ask before you book.",
    image: "/images/tech-master/cat-home-service.jpg",
    accent: "accent-cyan",
  },
] as const;

export const products = [
  {
    category: "COMPUTERS",
    name: "Desktop Computers",
    copy: "Desktop systems, towers and complete PC setups.",
    image: "/images/tech-master/pc-desktop.jpg",
    href: "/computers",
  },
  {
    category: "LAPTOPS",
    name: "Laptops",
    copy: "Laptop choices plus expert laptop repair.",
    image: "/images/tech-master/cat-laptop-slim.jpg",
    href: "/laptops",
  },
  {
    category: "LED TVs",
    name: "LED TVs",
    copy: "Ask about display options and service.",
    image: "/images/tech-master/tv-40.jpg",
    href: "/displays",
  },
  {
    category: "ACCESSORIES",
    name: "Computer Accessories",
    copy: "Keyboards, mice, audio, cables and more.",
    image: "/images/tech-master/acc-bundle.jpg",
    href: "/accessories",
  },
  {
    category: "SPARE PARTS",
    name: "Computer Spare Parts",
    copy: "Components and replacement parts for repairs.",
    image: "/images/tech-master/spare-motherboard.jpg",
    href: "/spare-parts",
  },
] as const;

export const featuredCategories = products;

export type ServiceCategoryId =
  | "laptop"
  | "mobile"
  | "desktop"
  | "motherboard"
  | "lcd"
  | "console"
  | "gpu"
  | "networking"
  | "cctv"
  | "software"
  | "spares"
  | "home"
  | "setup";

export type ServiceCategory = {
  id: ServiceCategoryId;
  label: string;
  hint: string;
  images: GalleryItem[];
};

/** Union of Google Maps + WhatsApp business services. */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "laptop",
    label: "Laptop Repair",
    hint: "Diagnosis, screen, board and gaming laptop repair.",
    images: [
      { name: "Laptop Diagnosis Bench", image: "/images/tech-master/13.PNG" },
      { name: "Opened Laptop Service", image: "/images/tech-master/svc-laptop-open.jpg" },
      { name: "Hinge & Screen Cable", image: "/images/tech-master/svc-laptop-hinge.jpg" },
      { name: "Gaming Laptop Repair", image: "/images/tech-master/1.PNG" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Repair",
    hint: "Phone repair including water damage and diagnostics.",
    images: [
      { name: "Phone Hardware Repair", image: "/images/tech-master/svc-mobile-repair.jpg" },
      { name: "Water Damage Recovery", image: "/images/tech-master/svc-mobile-water.jpg" },
      { name: "Screen Replacement", image: "/images/tech-master/svc-mobile-screen.jpg" },
      { name: "Board-Level Phone Work", image: "/images/tech-master/svc-mobile-board.jpg" },
    ],
  },
  {
    id: "desktop",
    label: "Desktop & PC",
    hint: "PC builds, cleaning, upgrades and desktop repair.",
    images: [
      { name: "PC Dust Cleaning", image: "/images/tech-master/svc-pc-clean.jpg" },
      { name: "Hardware Upgrade", image: "/images/tech-master/svc-pc-upgrade.jpg" },
      { name: "Tower Service", image: "/images/tech-master/svc-pc-tower-work.jpg" },
      { name: "Custom PC Build", image: "/images/tech-master/svc-pc-build.jpg" },
    ],
  },
  {
    id: "motherboard",
    label: "Motherboard / Micro-soldering",
    hint: "Advanced micro-soldering for dead boards and chip-level repair.",
    images: [
      { name: "Micro-soldering Station", image: "/images/tech-master/micro-solder.jpg" },
      { name: "Hot-Air Board Work", image: "/images/tech-master/svc-board-hotair.jpg" },
      { name: "Chip-Level Repair", image: "/images/tech-master/svc-board-chip.jpg" },
      { name: "Board Diagnostics", image: "/images/tech-master/51.PNG" },
    ],
  },
  {
    id: "lcd",
    label: "LCD / Display Repair",
    hint: "LCD and LED panel inspection and repair service.",
    images: [
      { name: "LCD Panel Service", image: "/images/tech-master/lcd-panel.jpg" },
      { name: "Display Fault Check", image: "/images/tech-master/svc-lcd-fault.jpg" },
      { name: "Panel Installation", image: "/images/tech-master/svc-lcd-install.jpg" },
      { name: "Screen Parts Stock", image: "/images/tech-master/svc-lcd-stock.jpg" },
    ],
  },
  {
    id: "console",
    label: "Xbox & PlayStation",
    hint: "Console repair for Xbox, PlayStation and gaming systems.",
    images: [
      { name: "PlayStation Repair", image: "/images/tech-master/console-ps.jpg" },
      { name: "Xbox Repair", image: "/images/tech-master/console-xbox.jpg" },
      { name: "Controller & Ports", image: "/images/tech-master/svc-console-ctrl.jpg" },
      { name: "Console Cleaning", image: "/images/tech-master/svc-console-clean.jpg" },
    ],
  },
  {
    id: "gpu",
    label: "Graphic Card Repair",
    hint: "GPU diagnosis, reflow support and graphics card service.",
    images: [
      { name: "GPU Repair Bench", image: "/images/tech-master/gpu-repair.jpg" },
      { name: "Thermal Paste Service", image: "/images/tech-master/svc-gpu-thermal.jpg" },
      { name: "Fan Replacement", image: "/images/tech-master/svc-gpu-fans.jpg" },
      { name: "Graphics Card Stock", image: "/images/tech-master/svc-gpu-stock.jpg" },
    ],
  },
  {
    id: "networking",
    label: "Networking",
    hint: "Routers, switches, Wi‑Fi and network setup support.",
    images: [
      { name: "Wi‑Fi Router", image: "/images/tech-master/net-router.jpg" },
      { name: "Network Switch", image: "/images/tech-master/net-switch.jpg" },
      { name: "Access Point Install", image: "/images/tech-master/svc-net-ap.jpg" },
      { name: "Cable Termination", image: "/images/tech-master/svc-net-cable.jpg" },
    ],
  },
  {
    id: "cctv",
    label: "CCTV",
    hint: "CCTV camera, DVR/NVR install and service support.",
    images: [
      { name: "CCTV Camera", image: "/images/tech-master/cctv-cam.jpg" },
      { name: "DVR / NVR Recorder", image: "/images/tech-master/cctv-dvr.jpg" },
      { name: "Camera Mounting", image: "/images/tech-master/svc-cctv-mount.jpg" },
      { name: "Monitor Live View", image: "/images/tech-master/svc-cctv-monitor.jpg" },
    ],
  },
  {
    id: "software",
    label: "Windows & Software",
    hint: "Windows install, corrupt OS fix, drivers and software setup.",
    images: [
      { name: "Windows Installation", image: "/images/tech-master/sw-install.jpg" },
      { name: "OS Recovery", image: "/images/tech-master/svc-sw-recovery.jpg" },
      { name: "Drivers & Apps", image: "/images/tech-master/svc-sw-drivers.jpg" },
      { name: "USB Install Bench", image: "/images/tech-master/svc-sw-usb.jpg" },
    ],
  },
  {
    id: "spares",
    label: "Spare Parts",
    hint: "Hardware and replacement parts.",
    images: [
      { name: "Parts Assortment", image: "/images/tech-master/svc-spares-spread.jpg" },
      { name: "SSD Storage", image: "/images/tech-master/spare-ssd.jpg" },
      { name: "Hard Disk (HDD)", image: "/images/tech-master/spare-hdd.jpg" },
      { name: "Laptop Battery", image: "/images/tech-master/spare-battery.jpg" },
      { name: "Motherboard", image: "/images/tech-master/spare-motherboard.jpg" },
      { name: "RAM / Memory", image: "/images/tech-master/spare-ram.jpg" },
      { name: "Laptop Charger", image: "/images/tech-master/spare-charger.jpg" },
    ],
  },
  {
    id: "home",
    label: "Home Service",
    hint: "On-site / home visit repair support — ask before booking.",
    images: [
      { name: "Home Service Visit", image: "/images/tech-master/home-visit.jpg" },
      { name: "Portable Repair Kit", image: "/images/tech-master/svc-home-kit.jpg" },
      { name: "Home Desktop Help", image: "/images/tech-master/svc-home-desktop.jpg" },
      { name: "Doorstep Support", image: "/images/tech-master/svc-home-door.jpg" },
    ],
  },
  {
    id: "setup",
    label: "Setup & Support",
    hint: "System setup, drivers and maintenance.",
    images: [
      { name: "Cable & Device Setup", image: "/images/tech-master/svc-setup-cables.jpg" },
      { name: "Monitor Setup", image: "/images/tech-master/svc-setup-monitors.jpg" },
      { name: "System Configuration", image: "/images/tech-master/setup-support.jpg" },
      { name: "Setup Complete", image: "/images/tech-master/svc-setup-done.jpg" },
    ],
  },
];

/**
 * Team showcase on the landing page.
 * Owner stays centered. Edit name / role (specialty) / image path here.
 */
export type TeamMember = {
  name: string;
  role: string;
  image: string;
  isOwner?: boolean;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Khizar Hayat",
    role: "Owner · Tech Master",
    image: "/images/team/team-owner.jpg",
    isOwner: true,
  },
  {
    name: "Ali",
    role: "Laptop & Mobile Technician",
    image: "/images/team/team-tech-1.jpg",
  },
  {
    name: "Hassan",
    role: "Customer Support",
    image: "/images/team/team-sales-1.jpg",
  },
  {
    name: "Usman",
    role: "Hardware Specialist",
    image: "/images/team/team-repair-1.jpg",
  },
];

/** Home highlight cards — Google + WhatsApp service union. */
export const serviceHighlights = [
  {
    title: "Laptop & Mobile",
    copy: "Laptop, phone and tablet repair with honest diagnosis.",
    image: "/images/tech-master/hl-laptop-mobile.jpg",
    href: "/services?cat=laptop",
  },
  {
    title: "Motherboard Micro-soldering",
    copy: "Dead boards fixed with advanced micro-soldering tools.",
    image: "/images/tech-master/hl-motherboard.jpg",
    href: "/services?cat=motherboard",
  },
  {
    title: "LCD · GPU · Consoles",
    copy: "LCD panels, graphic cards, Xbox and PlayStation repair.",
    image: "/images/tech-master/hl-lcd-gpu-console.jpg",
    href: "/services?cat=console",
  },
  {
    title: "Networking · CCTV · Home",
    copy: "Network setup, CCTV support and home service available.",
    image: "/images/tech-master/hl-net-cctv-home.jpg",
    href: "/services?cat=networking",
  },
  {
    title: "Windows & Software",
    copy: "Fresh Windows, corrupt OS recovery, drivers and apps.",
    image: "/images/tech-master/hl-software.jpg",
    href: "/services?cat=software",
  },
  {
    title: "Desktop & Spare Parts",
    copy: "PC builds, upgrades and replacement parts in stock.",
    image: "/images/tech-master/hl-desktop-spares.jpg",
    href: "/services?cat=desktop",
  },
] as const;
