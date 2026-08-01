# MEDO food

A portfolio-grade fast-food website concept for **MEDO food**, built around bold editorial art direction, original food photography, bilingual English/Albanian controls and a restrained motion system.

## What is included

- Responsive single-page restaurant experience
- English and Albanian interface toggle
- Filterable menu with euro pricing and dietary badges
- Interactive heat selector
- Mobile navigation and touch-friendly menu rail
- Reduced-motion support and visible keyboard focus
- Site-specific title, social card, favicon and metadata
- Original AI-generated food imagery stored locally as optimized WebP assets
- Cloudflare-compatible vinext output

## Stack

- React 19 + TypeScript
- vinext / Vite
- Motion for React
- Lucide icons
- Barlow Condensed + Inter Variable typography
- CSS with no component framework

## Run locally

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

The local site is available at `http://localhost:3000` by default.

## Validate

```bash
npm run build
npm test
npm run lint
npm run typecheck
```

## Deploy to Cloudflare for free

This project exports to static files and the production Wrangler configuration
contains no Worker script, database, storage, Images, AI or other service
bindings. Requests are served through Cloudflare Workers Static Assets.

```bash
npm run deploy:cloudflare:dry-run
npm run deploy:cloudflare
```

The default canonical URL is `https://www.medo-food.workers.dev`. If you later
attach a custom domain, set `SITE_URL` to its full HTTPS URL while building.
Buying or renewing that custom domain is separate from this free deployment.

## Production checklist

The content is a polished commercial concept, not a deployed restaurant listing. Before a real launch:

1. Remove the visible portfolio-concept label after confirming the physical address, opening hours and social handle.
2. Confirm every menu item, price and ingredient with the restaurant.
3. Replace or approve the allergen notice with the operator's legal wording.
4. Connect the primary ordering path to the restaurant's real phone, delivery partner or checkout.
5. Add analytics, Search Console and final local-business structured data only after the business details are verified.
6. Run a final accessibility, performance and cross-browser pass against the production domain.

## Asset notes

The four food photographs and `public/og.png` were generated specifically for MEDO food. Interface icons come from Lucide (ISC license). Barlow Condensed is distributed under the SIL Open Font License. Motion is MIT licensed.

Do not reuse another restaurant's logo, photography or branded artwork in this project.
