# Restaurant Food Ordering System (MEDO Food)

A modern, responsive, and interactive fast-food website and ordering concept for **MEDO food**. It features a bold editorial art direction, high-quality food photography, bilingual English/Albanian controls, and a restrained motion system.

## Features

- Responsive single-page restaurant experience
- Bilingual interface (English and Albanian toggle)
- Filterable menu with euro pricing and dietary badges
- Interactive heat level selector for menu items
- Mobile-friendly navigation and touch-optimized menu rail
- Accessibility focused: reduced-motion support and visible keyboard focus
- SEO ready: site-specific title, social card, favicon, and metadata
- Optimized WebP image assets
- Fast, Cloudflare-compatible vinext output

## Tech Stack

- React 19 + TypeScript
- vinext / Vite
- Motion for React
- Lucide icons
- Barlow Condensed + Inter Variable typography
- Custom CSS without bloated component frameworks

## Local Development

Requires Node.js `>=22.13.0`.

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The local development server will be available at `http://localhost:3000`.

## Building and Validation

```bash
# Build the production application
npm run build

# Run tests
npm test

# Linting and Typechecking
npm run lint
npm run typecheck
```

## Deployment

This project exports static files. Requests are served through Cloudflare Workers Static Assets.

```bash
# Dry run deployment
npm run deploy:cloudflare:dry-run

# Deploy to Cloudflare
npm run deploy:cloudflare
```
