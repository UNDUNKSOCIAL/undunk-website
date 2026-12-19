# UNDUNK — Product Studio, SaaS Services & Growth Marketing Website

A modern, high-craft portfolio, all-services directory, and products showcase built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**—configured for **\$0 static-friendly deployment on Vercel Free (Hobby)**.

## Features

- **Flagship Home (`/`)**: Hero value proposition, Dual Engine visual preview, capabilities marquee, interactive Services & Products previews, selected portfolio work, 4-step workflow, testimonials, FAQ accordion, and CTA banner.
- **All Services (`/services`)**: Filterable catalog across **Product Building**, **SaaS Services**, **Marketing & Growth**, and **Design & AI**, plus engagement models.
- **Products Lab (`/products` & `/products/[slug]`)**: Searchable & filterable showcase of **UNDUNK Originals (in-house products)**, **SaaS Platforms**, **AI & Marketing tools**, and **Starter Kits**, complete with Quick-View Modal and static detail pages.
- **Portfolio & Case Studies (`/work` & `/work/[slug]`)**: Results-driven case studies with metrics, challenges, architecture summaries, and tech stacks.
- **About (`/about`)** & **Contact (`/contact`)**: Smart inquiry form supporting URL prefill (`?service=...` / `?product=...`), optional Web3Forms free integration, and instant Email / WhatsApp / Copy-Brief fallbacks.
- **Clean Light Brand Theme**: Built around the UNDUNK logo's Navy, Cobalt, and Cyan palette (`#14499b` / `#0e74d1` / `#0891b2`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customizing Content

All text, services, products, case studies, and contact details live in typed files under `data/`:

- `data/site.ts` — Brand tagline, email, WhatsApp number, social links, metrics, process steps, tech stack
- `data/services.ts` — Service pillars, deliverables, timelines
- `data/products.ts` — In-house products, SaaS platforms, starter kits, specs
- `data/portfolio.ts` — Case studies and results
- `data/testimonials.ts` — Client testimonials & FAQ items

## Free Contact Form Integration (Optional)

The `/contact` page works out of the box via Email, WhatsApp, and Copy-Brief actions. To also receive silent background form submissions for free:

1. Create a free access key at [Web3Forms](https://web3forms.com).
2. Add it to `.env.local` (and in Vercel Project Settings -> Environment Variables):
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

## Deploying to Vercel Free (Hobby Tier)

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push this `d:\UNDUNK` folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep default Next.js build settings (`npm run build`) and click **Deploy**.

### Option 2: Vercel CLI
```bash
npx vercel
```
Follow the prompts to link your free Hobby account and deploy immediately.
