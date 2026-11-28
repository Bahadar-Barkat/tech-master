import { serviceCategories, type ServiceCategoryId } from "@/lib/site";
import type { ServiceGallery, ServiceGalleryImage } from "@/lib/site-config";

export function slugifyServiceName(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function serviceItemHref(categoryId: string, slug: string) {
  return `/services/${encodeURIComponent(categoryId)}/${encodeURIComponent(slug)}`;
}

/** Default simple-English copy for each service card (admin can override). */
const DEFAULT_DESCRIPTIONS: Record<string, string> = {
  "laptop:laptop-diagnosis-bench":
    "We check your laptop carefully to find the real problem. This includes power tests, basic hardware checks, and a clear report of what needs repair before any paid work starts.",
  "laptop:opened-laptop-service":
    "We open the laptop safely, clean dust where needed, and inspect the inside parts. Useful for overheating, noise, or when a deeper look is required.",
  "laptop:hinge-and-screen-cable":
    "We repair or replace weak hinges and the screen cable that often causes flickering or a blank display. The goal is a screen that opens smoothly and works reliably.",
  "laptop:gaming-laptop-repair":
    "We service gaming laptops for heat, performance drops, graphics issues, and common board problems. You get diagnosis first, then a clear repair plan.",

  "mobile:phone-hardware-repair":
    "We repair phone hardware issues such as charging faults, buttons, speakers, and other part failures. Diagnosis comes first so you know the cost before we proceed.",
  "mobile:water-damage-recovery":
    "If your phone got wet, we clean corrosion, dry the board safely, and test key functions. Early treatment gives the best chance of recovery.",
  "mobile:screen-replacement":
    "We replace cracked or dead phone screens with a compatible panel and test touch, display, and sensors after fitting.",
  "mobile:board-level-phone-work":
    "For phones that will not power on or have chip-level faults, we do board-level repair with fine tools. Not every board can be saved — we tell you honestly after inspection.",

  "desktop:pc-dust-cleaning":
    "We open the PC, remove dust from fans and heatsinks, and improve airflow. This helps with overheating, loud fans, and sudden shutdowns.",
  "desktop:hardware-upgrade":
    "We upgrade RAM, storage, or other parts to make your PC faster. We confirm compatibility first, then install and test.",
  "desktop:tower-service":
    "Full tower service: inspection, cleaning, cable check, and testing. Ideal when the PC is slow, noisy, or unstable.",
  "desktop:custom-pc-build":
    "We build a custom PC from chosen parts, assemble it carefully, install the system, and test performance before handover.",

  "motherboard:micro-soldering-station":
    "Advanced micro-soldering for dead or damaged boards. Tiny chips and power lines are repaired under magnification when normal part swaps are not enough.",
  "motherboard:hot-air-board-work":
    "We use controlled hot-air tools to rework chips and connections on a motherboard. Used for many no-power and display faults.",
  "motherboard:chip-level-repair":
    "Chip-level repair targets failed ICs and power circuits. After work we test charging, display, and boot where possible.",
  "motherboard:board-diagnostics":
    "We measure voltages and trace faults on the board to find the failed area. You get a clear diagnosis before repair continues.",

  "lcd:lcd-panel-service":
    "We inspect LCD/LED panels for lines, dim backlight, or no image, then repair or replace what is needed.",
  "lcd:display-fault-check":
    "A focused display test to confirm whether the fault is the panel, cable, or board. Saves time and avoids wrong part changes.",
  "lcd:panel-installation":
    "We fit a replacement panel carefully, reconnect ribbons, and test brightness, colours, and image stability.",
  "lcd:screen-parts-stock":
    "We keep common laptop/display screen parts for faster repairs. Ask in store for your model match.",

  "console:playstation-repair":
    "PlayStation repair for power, HDMI, overheating, and disc/drive issues. We diagnose first, then repair with your approval.",
  "console:xbox-repair":
    "Xbox repair for boot problems, video output, heat, and common hardware faults. Clear pricing after inspection.",
  "console:controller-and-ports":
    "We fix controllers and console ports (USB/HDMI) when buttons fail, sticks drift, or connectors are loose/damaged.",
  "console:console-cleaning":
    "Deep clean for consoles: dust removal, thermal paste refresh where needed, and cooler airflow for longer life.",

  "gpu:gpu-repair-bench":
    "Graphics card diagnosis and repair for no display, artefacts, or driver crashes linked to hardware. We test before and after work.",
  "gpu:thermal-paste-service":
    "We clean the GPU cooler and apply fresh thermal paste to reduce heat and fan noise. Helps cards that throttle or shut down.",
  "gpu:fan-replacement":
    "Noisy or dead GPU fans are replaced with suitable parts, then the card is tested under load.",
  "gpu:graphics-card-stock":
    "Ask about available graphics cards for upgrade or replacement. We help match a card to your PC and needs.",

  "networking:wi-fi-router":
    "Router setup and troubleshooting for weak Wi‑Fi, dropped connection, or new network installs at home or shop.",
  "networking:network-switch":
    "We set up and check network switches for stable wired connections across multiple PCs and devices.",
  "networking:access-point-install":
    "Access point install to extend Wi‑Fi coverage in larger homes, offices, or shops.",
  "networking:cable-termination":
    "We cut, crimp, and test Ethernet cables for clean, reliable network links.",

  "cctv:cctv-camera":
    "CCTV camera supply/support and setup help so you get a clear view of the areas you want to cover.",
  "cctv:dvr-nvr-recorder":
    "DVR/NVR recorder setup, recording checks, and playback help for your camera system.",
  "cctv:camera-mounting":
    "We help mount cameras at useful angles and secure cabling for outdoor or indoor coverage.",
  "cctv:monitor-live-view":
    "Live-view monitor setup so you can watch cameras in real time from a screen in the shop or home.",

  "software:windows-installation":
    "Fresh Windows install with basic drivers. We can keep your personal files when possible — ask before we start.",
  "software:os-recovery":
    "Recovery for systems that will not boot, show startup repair loops, or have a corrupted Windows install.",
  "software:drivers-and-apps":
    "We install needed drivers and common apps after a new OS or upgrade so Wi‑Fi, audio, and graphics work properly.",
  "software:usb-install-bench":
    "Bootable USB install service when the PC cannot start from the hard drive. Useful for clean installs and recovery.",

  "spares:parts-assortment":
    "Browse common spare parts for laptops and PCs. Staff will help you pick the right part for your model.",
  "spares:ssd-storage":
    "SSD upgrade for faster boot and app loading. We can clone or reinstall as needed.",
  "spares:hard-disk-hdd":
    "HDD options for extra storage. We advise on size and fitting for desktop or laptop use.",
  "spares:laptop-battery":
    "Compatible laptop battery replacement and a basic health check after fitting.",
  "spares:motherboard":
    "Motherboard parts/support for repair jobs. Compatibility is checked before any board change.",
  "spares:ram-memory":
    "RAM upgrade to improve multitasking. We match the correct type and speed for your machine.",
  "spares:laptop-charger":
    "Laptop charger replacement for common tip sizes and wattages. Bring your laptop so we can match it.",

  "home:home-service-visit":
    "On-site visit for repair or setup at your home/office (when available). Please call to confirm timing and area.",
  "home:portable-repair-kit":
    "We bring a portable tool kit for doorstep diagnosis and many common fixes without taking the device away.",
  "home:home-desktop-help":
    "Home desktop help: setup, cable checks, slow-PC cleaning advice, and basic troubleshooting on site.",
  "home:doorstep-support":
    "Doorstep support for customers who cannot visit the shop. Booking depends on schedule — call first.",

  "setup:cable-and-device-setup":
    "We connect your PC, monitor, keyboard, mouse, and power/data cables neatly, then power on and check that everything is detected. Ideal for a new desk or after moving equipment.",
  "setup:monitor-setup":
    "Monitor setup and basic calibration: correct cables (HDMI/DisplayPort), display mode, and dual-monitor arrangement when needed.",
  "setup:system-configuration":
    "We configure the system after install — user account basics, updates, drivers, and everyday settings so the PC is ready to use.",
  "setup:setup-complete":
    "Final check after setup: boot test, display, sound, network, and a short walkthrough of what was done.",
};

export function defaultDescriptionFor(categoryId: string, slug: string, name: string) {
  const key = `${categoryId}:${slug}`;
  return (
    DEFAULT_DESCRIPTIONS[key] ||
    `${name} is available at Tech Master. Call the shop for diagnosis, timing, and a clear price before we start work.`
  );
}

export function withServiceMeta(
  categoryId: ServiceCategoryId | string,
  item: { name: string; image: string; description?: string; slug?: string },
): ServiceGalleryImage {
  const slug = item.slug || slugifyServiceName(item.name);
  return {
    name: item.name,
    image: item.image,
    slug,
    description: item.description?.trim() || defaultDescriptionFor(categoryId, slug, item.name),
  };
}

export function buildDefaultServiceGalleries(): ServiceGallery[] {
  return serviceCategories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    hint: cat.hint,
    images: cat.images.map((img) => withServiceMeta(cat.id, img)),
  }));
}

/** Merge DB/admin overrides onto code defaults (keeps new services from code; keeps admin descriptions). */
export function mergeServiceGalleries(
  fallback: ServiceGallery[],
  stored: ServiceGallery[],
): ServiceGallery[] {
  if (!stored.length) return fallback;

  return fallback.map((fbCat) => {
    const stCat = stored.find((c) => c.id === fbCat.id);
    if (!stCat) return fbCat;

    return {
      id: fbCat.id,
      label: stCat.label?.trim() || fbCat.label,
      hint: stCat.hint?.trim() || fbCat.hint,
      images: fbCat.images.map((fbImg) => {
        const stImg = stCat.images.find(
          (img) =>
            (img.slug && img.slug === fbImg.slug) ||
            img.image === fbImg.image ||
            img.name.trim().toLowerCase() === fbImg.name.trim().toLowerCase(),
        );
        const slug = fbImg.slug || slugifyServiceName(fbImg.name);
        const description =
          stImg?.description?.trim() ||
          fbImg.description?.trim() ||
          defaultDescriptionFor(fbCat.id, slug, fbImg.name);
        return {
          name: stImg?.name?.trim() || fbImg.name,
          image: stImg?.image?.trim() || fbImg.image,
          slug,
          description,
        };
      }),
    };
  });
}

export function findServiceItem(categoryId: string, slug: string, galleries: ServiceGallery[]) {
  const cat = galleries.find((g) => g.id === categoryId);
  if (!cat) return null;
  const item = cat.images.find((img) => (img.slug || slugifyServiceName(img.name)) === slug);
  if (!item) return null;
  return { category: cat, item };
}
