# 786 Laptop House

Website for **786 Laptop House** (domain: 786laptops), matching the shop card branding.

**Address:** Block No. 8, Computer Market, Khanewal

**Phone:** 0313-6109002 · 0317-6468109 (WhatsApp) · 0301-0786567

**Products and services:** Desktop computers, laptops (new & used), LED TVs (32, 40, 55 and 85 inches), accessories, spare parts and guaranteed repair services.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- React 19
- Prisma and PostgreSQL

## Development

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```sh
npm run build
npm start
```

## Admin

Product images, names, prices, quantities and categories are managed from `/admin` (upload via Cloudinary). Public catalog pages pull live admin products with static gallery fallbacks.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home and featured categories |
| `/shop` | All product categories |
| `/computers` | Desktop computers |
| `/laptops` | Laptops |
| `/displays` | LED TVs |
| `/accessories` | Computer accessories |
| `/spare-parts` | Components and spare parts |
| `/services` | Repair and setup services |
| `/about` | About 786 Laptop House |
| `/contact` | Contact and store location |
