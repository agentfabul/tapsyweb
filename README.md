# Tapsy website

Single-page marketing site for **Tapsy**: custom NFC cards and websites (web portfolios, love websites, business websites).

React + Vite + TypeScript + Tailwind CSS. No backend; it builds to a static site you can host on Netlify or Vercel.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the built site locally
npm run images     # convert PNGs in public/assets to WebP (run after swapping images)
```

## Where to change things

| What | File |
|---|---|
| **Prices** (NFC cards, websites, barkada deal, bulk minimum) | `src/data/pricing.ts` |
| Card designs in the gallery | `src/data/designs.ts` |
| Website services (carousel + service cards) | `src/data/services.ts` |
| FAQ answers | `src/data/faq.ts` |
| Instagram / Facebook / email links, announcement bar, nav links | `src/data/site.ts` |
| Customer reviews (section stays hidden while empty) | `src/data/testimonials.ts` |
| Page title, description, social share tags, JSON-LD | `index.html` |
| Your live domain (used in share tags) | `.env` → `VITE_SITE_URL` |

### Placeholders to fill in

Anything written as `[PRICE]`, `[X]` or `[...]` shows on the site exactly like that until you replace it:

- `src/data/pricing.ts`: barkada deal price, all website prices, website pages / revisions / turnaround days.
- `src/data/faq.ts`: turnaround days, payment methods, hosting & domain, edits & revisions.
- `.env`: set `VITE_SITE_URL` to your real domain so Facebook/Instagram link previews show `og-image.png`.

### Prices

Each price can be:

```ts
price: 299                      // ₱299
price: { min: 499, max: 699 }   // ₱499–₱699
price: '[PRICE]'                // shown as ₱[PRICE] until you change it
```

## Swapping images

All images live in `public/assets/`. The site uses the **`.webp`** versions; the `.png` files are the originals.

1. Replace the PNG with the same file name (for example `personal-ig-front.png`).
2. Run `npm run images` to regenerate the WebP files (and the apple-touch icon).
3. Refresh the page.

Current files:

| File | Used for |
|---|---|
| `personal-ig-front/back`, `personal-fb-front/back` (640×1000) | Spinning cards in the hero, gallery |
| `student-mutuals`, `student-id`, `student-notebook`, `student-dark` (+ `-back`) (1050×600) | Student designs |
| `clean-ig`, `clean-fb` (+ `-back`) | Clean designs |
| `pro-front`, `pro-back` | Pro business card design |
| `site-portfolio`, `site-love`, `site-business` (1280×800) | Website carousel + service cards |
| `promo-*.png` (1080×1350) | "Seen on Instagram" strip |
| `og-image.png` (1200×630) | Social share preview |
| `logo-dark.png`, `logo-mark.svg` | Logo files (the site draws the logo inline) |
| `qr-instagram.svg`, `qr-facebook.svg` | QR codes in the order section |

To add a new card design: put `my-design.png` and `my-design-back.png` in `public/assets`, run `npm run images`, then add an entry in `src/data/designs.ts`.

If you change your Instagram or Facebook link, regenerate the QR codes too (any QR generator works; save them as `qr-instagram.svg` / `qr-facebook.svg`).

## Deploy

### Netlify
1. Push this folder to a GitHub repo.
2. In Netlify: **Add new site → Import from Git**, pick the repo.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
4. Add an environment variable `VITE_SITE_URL` with your Netlify URL or custom domain.

Or drag-and-drop: run `npm run build` and drop the `dist` folder on <https://app.netlify.com/drop>.

### Vercel
1. Push to GitHub, then **Add New → Project** in Vercel and import the repo.
2. Vercel detects Vite (`vercel.json` is included). Build `npm run build`, output `dist`.
3. Add `VITE_SITE_URL` under **Settings → Environment Variables**.

## Project structure

```
src/
  App.tsx                 page sections in order
  index.css               Tailwind theme (brand colors, fonts) + animations
  components/
    Card3D.tsx            reusable 360° spinning card (pause, drag, reduced-motion Flip)
    WebsiteCarousel3D.tsx 3D ring of browser windows (chips, pause, drag; slider on phones)
    Hero, HowItWorks, DesignsGallery, WebsiteServices, WhyTapsy,
    SeenOnInstagram, Pricing, FAQ, Testimonials, OrderSection,
    Navbar, AnnouncementBar, Footer, FloatingOrder, Logo, icons, Reveal
  data/                   everything you'll want to edit (see table above)
  hooks/                  useReducedMotion, useMediaQuery, useInView
  lib/order.tsx           order form state, pre-fill from any "Order" button, mailto builder
scripts/optimize-images.mjs
```

## Notes

- The order form doesn't send anything by itself. It opens the visitor's email app with a pre-filled message to tapsy0327@gmail.com, or copies the message so they can paste it into an Instagram/Facebook DM.
- Animations respect the visitor's "reduce motion" setting: cards stop spinning and get a Flip button, the carousel stays still.
- Never add made-up reviews to `testimonials.ts`.
- If `npm install` warns that esbuild/sharp install scripts were skipped, that's fine; both work from their prebuilt packages.
