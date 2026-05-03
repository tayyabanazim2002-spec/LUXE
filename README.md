# LUXE Store — Shopify-Style E-Commerce with Vite + React

A professional, fully-featured e-commerce storefront built with Vite + React, ready to deploy on Vercel.

## Features
- 🛒 Full shopping cart with drawer UI
- 🔍 Product filtering, search & sorting
- 📱 Fully responsive (mobile-first)
- 🎨 Luxury editorial aesthetic
- ⚡ Blazing fast with Vite
- 🚀 Zero-config Vercel deployment

## Pages
- **Home** — Hero, category grid, featured products, editorial, trust badges
- **Shop** — Filterable/sortable product grid
- **Product Detail** — Full product page with size selector, cart integration, related products
- **Collections** — Editorial collection overview
- **About** — Brand story, values, team
- **Checkout** — Full checkout form with order summary

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Vite — hit **Deploy**

No extra configuration needed — `vercel.json` handles SPA routing.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── CartDrawer.jsx / .css
│   ├── ProductCard.jsx / .css
│   └── Footer.jsx / .css
├── pages/
│   ├── Home.jsx / .css
│   ├── Shop.jsx / .css
│   ├── ProductDetail.jsx / .css
│   ├── Collections.jsx / .css
│   ├── About.jsx / .css
│   └── Checkout.jsx / .css
├── data/
│   └── products.js
├── hooks/
│   └── useCart.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

- **Products**: Edit `src/data/products.js`
- **Colors/Fonts**: Edit CSS variables in `src/index.css`
- **Add pages**: Add route in `src/App.jsx`
