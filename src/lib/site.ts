export const site = {
  name: "Zeeshan Computers",
  tagline: "Computers, Laptops, Displays — Sales & Service",
  description:
    "Buy computers, laptops and LED/LCD displays — or get repair service for old and broken systems at Zeeshan Computers in Khanewal.",
  owner: "M. Zeeshan",
  phone: "0306-8276290",
  phoneHref: "tel:+923068276290",
  whatsappHref: "https://wa.me/923068276290",
  address: "Block No. 8, Computer Market, Khanewal",
  /** Opens Google Maps at the shop (search / pin). */
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Block+No.+8,+Computer+Market,+Khanewal,+Pakistan",
  /** Opens turn-by-turn directions to the shop. */
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Block+No.+8,+Computer+Market,+Khanewal,+Pakistan",
  /** Embedded live map for the contact page. */
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Block+No.+8,+Computer+Market,+Khanewal,+Pakistan&z=16&output=embed",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Computers", href: "/computers" },
  { label: "Laptops", href: "/laptops" },
  { label: "LED & LCD", href: "/displays" },
  { label: "Accessories", href: "/accessories" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const categories = [
  {
    name: "Computers",
    href: "/computers",
    copy: "Desktop systems for home, work and business.",
    image: "/images/category-desktop.jpg",
    accent: "accent-warm",
  },
  {
    name: "Laptops",
    href: "/laptops",
    copy: "Portable computers for productive everyday use.",
    image: "/images/category-laptop.jpg",
    accent: "accent-sky",
  },
  {
    name: "LED & LCD",
    href: "/displays",
    copy: "Display options in practical screen sizes.",
    image: "/images/category-displays.jpg",
    accent: "accent-purple",
  },
  {
    name: "Monitors",
    href: "/displays",
    copy: "Clear, reliable displays for computer setups.",
    image: "/images/feat-monitor.jpg",
    accent: "accent-green",
  },
  {
    name: "Accessories",
    href: "/accessories",
    copy: "Useful essentials for a complete setup.",
    image: "/images/category-accessories.jpg",
    accent: "accent-sky",
  },
  {
    name: "Computer Components",
    href: "/shop",
    copy: "Core hardware for builds and upgrades.",
    image: "/images/category-components.jpg",
    accent: "accent-warm",
  },
] as const;

export const products = [
  {
    category: "COMPUTERS",
    name: "Desktop Computer Systems",
    copy: "Practical systems for everyday and office computing.",
    image: "/images/category-desktop.jpg",
    href: "/computers",
  },
  {
    category: "LAPTOPS",
    name: "Professional Laptops",
    copy: "Portable performance for work, study and daily tasks.",
    image: "/images/category-laptop.jpg",
    href: "/laptops",
  },
  {
    category: "DISPLAYS",
    name: "LED & LCD Displays",
    copy: "Modern display options for home and business use.",
    image: "/images/category-displays.jpg",
    href: "/displays",
  },
  {
    category: "ACCESSORIES",
    name: "Computer Accessories",
    copy: "Keyboards, mice, headsets, storage, cables and adapters.",
    image: "/images/category-accessories.jpg",
    href: "/accessories",
  },
  {
    category: "COMPONENTS",
    name: "Computer Components",
    copy: "Hardware components for new systems and upgrades.",
    image: "/images/category-components.jpg",
    href: "/shop",
  },
] as const;

/** Each card uses a unique image — no repeats. */
export const featuredCategories = [
  {
    category: "COMPUTERS",
    name: "Desktop Computers",
    copy: "Complete desktop systems for home and business.",
    image: "/images/category-desktop.jpg",
    href: "/computers",
  },
  {
    category: "LAPTOPS",
    name: "Professional Laptops",
    copy: "Portable laptops for work, study and daily use.",
    image: "/images/category-laptop.jpg",
    href: "/laptops",
  },
  {
    category: "LAPTOPS",
    name: "Everyday Laptops",
    copy: "Practical laptops for students and everyday tasks.",
    image: "/images/feat-laptop-everyday.jpg",
    href: "/laptops",
  },
  {
    category: "DISPLAYS",
    name: "LED & LCD Displays",
    copy: "LED and LCD screens for home and office.",
    image: "/images/category-displays.jpg",
    href: "/displays",
  },
  {
    category: "DISPLAYS",
    name: '32" LED / LCD',
    copy: "Compact display size for everyday viewing.",
    image: "/images/feat-led-32.jpg",
    href: "/displays",
  },
  {
    category: "DISPLAYS",
    name: '42" LED / LCD',
    copy: "Mid-size screens for living rooms and offices.",
    image: "/images/feat-led-42.jpg",
    href: "/displays",
  },
  {
    category: "DISPLAYS",
    name: '50" LED / LCD',
    copy: "Larger display options — ask for availability.",
    image: "/images/feat-led-50.jpg",
    href: "/displays",
  },
  {
    category: "MONITORS",
    name: "Computer Monitors",
    copy: "Clear monitors for desk and office setups.",
    image: "/images/feat-monitor.jpg",
    href: "/displays",
  },
  {
    category: "COMPUTERS",
    name: "Office Computer Setups",
    copy: "Ready desk setups for business and accounts work.",
    image: "/images/hero-workstation.jpg",
    href: "/computers",
  },
  {
    category: "ACCESSORIES",
    name: "Keyboards & Mice",
    copy: "Input devices to complete any computer setup.",
    image: "/images/feat-keyboard-mouse.jpg",
    href: "/accessories",
  },
  {
    category: "ACCESSORIES",
    name: "Headsets",
    copy: "Headsets for calls, study and entertainment.",
    image: "/images/feat-headset.jpg",
    href: "/accessories",
  },
  {
    category: "ACCESSORIES",
    name: "Speakers",
    copy: "Computer speaker systems for clear audio.",
    image: "/images/feat-speakers.jpg",
    href: "/accessories",
  },
  {
    category: "ACCESSORIES",
    name: "Cables & Adapters",
    copy: "USB, HDMI and other essential connectors.",
    image: "/images/feat-cables.jpg",
    href: "/accessories",
  },
  {
    category: "ACCESSORIES",
    name: "Storage Devices",
    copy: "SSD and USB storage options.",
    image: "/images/feat-storage.jpg",
    href: "/accessories",
  },
  {
    category: "COMPONENTS",
    name: "Computer Components",
    copy: "Hardware for builds, maintenance and upgrades.",
    image: "/images/category-components.jpg",
    href: "/shop",
  },
  {
    category: "COMPONENTS",
    name: "CPU & Motherboard",
    copy: "Core hardware for new systems and upgrades.",
    image: "/images/feat-motherboard.jpg",
    href: "/shop",
  },
  {
    category: "COMPONENTS",
    name: "RAM & Memory",
    copy: "Memory upgrades for smoother performance.",
    image: "/images/feat-ram.jpg",
    href: "/shop",
  },
  {
    category: "COMPONENTS",
    name: "GPU & Graphics",
    copy: "Graphics cards for capable computer builds.",
    image: "/images/feat-gpu.jpg",
    href: "/shop",
  },
  {
    category: "COMPONENTS",
    name: "Power Supply & Cooling",
    copy: "PSU and cooling parts for stable systems.",
    image: "/images/feat-psu-cooling.jpg",
    href: "/shop",
  },
  {
    category: "COMPONENTS",
    name: "PC Cases",
    copy: "Cases for new builds and system refreshes.",
    image: "/images/feat-pc-case.jpg",
    href: "/shop",
  },
  {
    category: "ACCESSORIES",
    name: "Computer Accessories",
    copy: "Essential accessories for a complete setup.",
    image: "/images/category-accessories.jpg",
    href: "/accessories",
  },
] as const;

export type GalleryItem = {
  name: string;
  image: string;
  description?: string;
  quantity?: number;
  price?: number;
};

/** Image-first galleries — unique photos per category, max 10 each. */
export const laptopGallery: GalleryItem[] = [
  { name: "Professional Laptop", image: "/images/category-laptop.jpg" },
  { name: "Everyday Laptop", image: "/images/feat-laptop-everyday.jpg" },
  { name: "Slim Ultrabook", image: "/images/laptop-01.jpg" },
  { name: "Closed Laptop", image: "/images/laptop-02.jpg" },
  { name: "Business Laptop", image: "/images/laptop-03.jpg" },
  { name: "Keyboard View", image: "/images/laptop-04.jpg" },
  { name: "Work Laptop", image: "/images/laptop-05.jpg" },
  { name: "Student Laptop", image: "/images/laptop-06.jpg" },
  { name: "Laptop with Mouse", image: "/images/laptop-07.jpg" },
  { name: "Performance Laptop", image: "/images/laptop-08.jpg" },
];

export const pcGallery: GalleryItem[] = [
  { name: "Desktop Setup", image: "/images/category-desktop.jpg" },
  { name: "Workstation", image: "/images/hero-workstation.jpg" },
  { name: "PC Tower", image: "/images/pc-01.jpg" },
  { name: "Full Desktop Kit", image: "/images/pc-02.jpg" },
  { name: "All-in-One Style", image: "/images/pc-03.jpg" },
  { name: "Glass Side Panel PC", image: "/images/pc-04.jpg" },
  { name: "Office Desktop", image: "/images/pc-05.jpg" },
  { name: "Monitor + Tower", image: "/images/pc-06.jpg" },
  { name: "PC Case", image: "/images/feat-pc-case.jpg" },
];

export const accessoryGallery: GalleryItem[] = [
  { name: "Keyboard", image: "/images/acc-keyboard.jpg" },
  { name: "Mouse", image: "/images/acc-mouse.jpg" },
  { name: "Keyboard & Mouse Set", image: "/images/feat-keyboard-mouse.jpg" },
  { name: "Headset", image: "/images/feat-headset.jpg" },
  { name: "Speakers", image: "/images/feat-speakers.jpg" },
  { name: "Cables & Adapters", image: "/images/feat-cables.jpg" },
  { name: "Accessories Bundle", image: "/images/category-accessories.jpg" },
];

export const sparePartsGallery: GalleryItem[] = [
  { name: "RAM / Memory", image: "/images/feat-ram.jpg" },
  { name: "SSD Storage", image: "/images/feat-storage.jpg" },
  { name: "Hard Disk (HDD)", image: "/images/part-hdd.jpg" },
  { name: "DVD / Optical Drive", image: "/images/part-dvd.jpg" },
  { name: "GPU / Graphics", image: "/images/feat-gpu.jpg" },
  { name: "Motherboard & CPU", image: "/images/feat-motherboard.jpg" },
  { name: "Power Supply & Cooling", image: "/images/feat-psu-cooling.jpg" },
  { name: "Laptop Spare Parts", image: "/images/spare-laptop-parts.jpg" },
  { name: "Components Mix", image: "/images/category-components.jpg" },
];

export const serviceGallery: GalleryItem[] = [
  { name: "Desktop Repair", image: "/images/service-repair-desktop.jpg" },
  { name: "Laptop Repair", image: "/images/service-repair-laptop.jpg" },
  { name: "LED / LCD Service", image: "/images/service-repair-display.jpg" },
  { name: "Setup & Support", image: "/images/service-setup-support.jpg" },
  { name: "Spare Parts for Repair", image: "/images/spare-laptop-parts.jpg" },
];

export type ServiceCategoryId =
  | "desktop"
  | "laptop"
  | "display"
  | "spares"
  | "tools"
  | "setup";

export type ServiceCategory = {
  id: ServiceCategoryId;
  label: string;
  hint: string;
  images: GalleryItem[];
};

/** Click a service type to reveal related work photos (portfolio-style). */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "desktop",
    label: "Desktop Repair",
    hint: "Diagnosis and repair for desktop PCs",
    images: [
      { name: "Desktop Service", image: "/images/service-repair-desktop.jpg" },
      { name: "Opened PC Repair", image: "/images/svc-broken-pc-01.jpg" },
      { name: "Board Diagnosis", image: "/images/svc-board-01.jpg" },
      { name: "PSU Testing", image: "/images/svc-psu-test-01.jpg" },
      { name: "Cleaning & Maintenance", image: "/images/svc-clean-01.jpg" },
    ],
  },
  {
    id: "laptop",
    label: "Laptop Service",
    hint: "Laptop inspection, servicing and repair",
    images: [
      { name: "Laptop Service", image: "/images/service-repair-laptop.jpg" },
      { name: "Laptop Hardware Work", image: "/images/svc-broken-laptop-01.jpg" },
      { name: "Laptop Spare Parts", image: "/images/svc-spares-02.jpg" },
      { name: "Spare Parts Kit", image: "/images/spare-laptop-parts.jpg" },
      { name: "Maintenance Work", image: "/images/svc-maintain-01.jpg" },
    ],
  },
  {
    id: "display",
    label: "LED / LCD Service",
    hint: "Display and screen service support",
    images: [
      { name: "Display Service", image: "/images/service-repair-display.jpg" },
      { name: "LED / LCD Workshop", image: "/images/svc-display-01.jpg" },
      { name: "Monitor Check", image: "/images/feat-monitor.jpg" },
      { name: "Display Range", image: "/images/category-displays.jpg" },
    ],
  },
  {
    id: "spares",
    label: "Spare Parts",
    hint: "RAM, storage, boards and replacement parts",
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
    hint: "Workshop tools used for diagnosis and repair",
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
    hint: "New system setup and installation help",
    images: [
      { name: "Setup Support", image: "/images/service-setup-support.jpg" },
      { name: "Desk Installation", image: "/images/svc-setup-01.jpg" },
      { name: "Maintenance", image: "/images/svc-maintain-01.jpg" },
      { name: "Full Desktop Kit", image: "/images/pc-02.jpg" },
    ],
  },
];

