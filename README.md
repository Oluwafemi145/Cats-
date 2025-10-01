# CatSpot — Next.js demo (pages-router)

This project is a Next.js (pages router) demo built from the PuppySpot-style sample you provided, converted into a cat-themed marketplace.

Features
- Listings (static data)
- Filters & search (client-side on the listings page)
- Static generation (SSG friendly) so you can `next export` to deploy to Netlify as static HTML, or deploy to Vercel as a Next.js app.
- Dynamic detail pages at `/cat/[id]`
- Contact page with both Netlify Forms markup (works on static export) and an API route at `/api/contact` (works on Vercel).

How to run locally
1. Install: `npm install`
2. Dev: `npm run dev` (http://localhost:3000)
3. Build + Export (for Netlify static): `npm run build` then `out/` will contain exported HTML (because `next export` writes to `out/` by default).

Deploy
- Vercel: Link the repo and deploy (supports API routes).
- Netlify: Use `npm run build` and then drag the generated `out/` folder to Netlify's drag & drop, or use the Netlify CLI to deploy the `out/` directory.

Notes on forms
- The contact form includes `data-netlify="true"` and a hidden `form-name` input so Netlify Forms will capture submissions on static export.
- For Vercel you can use the API route `/api/contact` (here it's a demo that logs payload to server console — adapt to send emails).

Replace images in `data/cats.json` with your own files in `public/` for production. Images currently hotlink Unsplash URLs.
