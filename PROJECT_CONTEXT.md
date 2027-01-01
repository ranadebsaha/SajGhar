# SAJ GHAR — Project Context

Read this file first. It contains everything needed to work on this project
without asking redundant questions.

## Brand & Location

- **Brand:** SAJ GHAR — Ladies Beauty Parlour & Salon (**100% English visible UI
  and data file — no Bengali script there**. Metadata keywords, JSON-LD
  `alternateName` and `public/llms.txt` MAY carry Bangla search variants like
  `সাজঘর` for local SEO - never in visible UI text)
- **Beautician:** Runa Saha
- **Location (GBP-exact NAP):** Katwa - Koichar Road, Khajurdihi, Koichor,
  Katwa, West Bengal **713150**, India (`studio.location` in
  `src/data/sajghorData.ts`; short prose form `studio.area` =
  "Khajurdihi, Katwa, Purba Bardhaman (Burdwan), West Bengal")
- **Hours (GBP-exact):** Daily 9:30 AM - 8:15 PM (`studio.hours`)
- **Alternate spellings:** Sajghar, Sajghor (used in metadata/JSON-LD)
- **Tagline:** "Look Beautiful, Feel Confident"
- Prices are in **₹ (INR)**. There are **no Dhaka/Bangladesh/৳ references anywhere**.

## Strict Contact Number Rules

| Purpose | Number | Link format | Rule |
|---|---|---|---|
| WhatsApp ONLY | `+91 9475345201` | `https://wa.me/919475345201` | **never** use `tel:` for this number |
| Call ONLY | `+91 9641892307` | `tel:+919641892307` | **never** use `wa.me` for this number |
| Email | `runasahasajghar@gmail.com` | `mailto:runasahasajghar@gmail.com` | footer Connect section |
| Facebook | — | `https://www.facebook.com/runa.saha.7798` | — |
| Google Maps | — | `https://share.google/cpmn0BOV5FdbDbgCv` | directions button in footer |

All values live in `src/data/sajghorData.ts` (`studio.whatsappNumber`,
`studio.callNumber`, `studio.email`, `whatsappFor()`, `telLink`). Never hardcode
numbers in components.

## Design System & Theme Rules

- **Mobile-first, strictly:** design for `360px–430px` screens first, then
  scale up. Min `44px` tap targets, no horizontal overflow, thumb-friendly.
- **Aesthetic:** "Sabyasachi / Kolkata Bridal Editorial" — boutique menu
  typography, generous whitespace, crisp **1px hairline dividers**, dotted
  price leaders (`menu-leader`). **No fluffy rounded icon cards.**
- **Colors (exact hex):**
  - Alabaster `#FBF8F3` (background)
  - Champagne `#F3ECDF`
  - Sindoor / oxblood `#5A1824` (primary, deep variant `#3D0F18`)
  - Antique gold `#B8925A`
  - Espresso ink `#1F1917`
  - Mapped to Tailwind: `ivory`, `champagne`, `burgundy`, `burgundyDeep`, `gold`, `espresso`, `taupe`
- **Fonts:** `Cormorant Garamond` (serif headings) + `Plus Jakarta Sans` (body).
  **100% English UI — no Bengali script anywhere; do not re-add the
  `Noto Serif Bengali` font.** Self-hosted via `next/font/local` in
  `layout.tsx` (variables `--font-cormorant` / `--font-jakarta` on `<html>`).
  The woff2 variable fonts live in `src/fonts/` (latin + latin-ext subsets,
  including the ₹ glyph; OFL license texts sit alongside them). We moved off
  `next/font/google` because it downloads font CSS at build time and fails on
  network-restricted CI runners — builds are now fully offline-capable.
  Never an inline `<style>` tag — that caused a React hydration error.
  Known upstream quirk: local **Windows** builds don't emit font preload
  links (Next.js issue #102771 — empty `next-font-manifest.json` on
  Windows); Linux CI/Vercel builds are unaffected.
  Small gold text on light backgrounds must use the `goldText` token
  (`#7A5A24`, WCAG AA) — plain `gold` (`#B8925A`) fails contrast there.
- **Images:** every `public/images/**/*.webp` also has `-480` / `-800` /
  `-1200` responsive variants; grid/carousel/certificate `<img>`s must use
  `srcSetFor()` from `sajghorData.ts` (originals stay for lightbox/modal).
  Regenerate variants with sharp after adding or replacing any photo.
- **SEO / agents:** `src/app/robots.ts` + `src/app/sitemap.ts` generate
  `/robots.txt` and `/sitemap.xml` (sitemap lists `/` priority 1 and
  `/gallery` priority 0.8); `public/llms.txt` describes the business
  for AI agents. Security headers (CSP, COOP, X-Frame-Options) live in
  `next.config.mjs`.
- **Local SEO:** `src/app/page.tsx` emits two JSON-LD blocks - `BeautySalon`
  (NAP matching the Google Business Profile exactly: address, PIN 713150,
  daily 09:30-20:15 hours, call-only telephone, areaServed, `hasOfferCatalog`
  built from `rateChart`; **no `aggregateRating`** - no verified review counts
  exist) and `FAQPage` (from `faqs`). `layout.tsx` metadata targets local
  queries (title ~64 chars, description ~156 chars, spelling variants +
  Bangla keywords, `robots` with googleBot max-image-preview/max-snippet).
  `robots.ts` explicitly allows Googlebot, Bingbot, Yahoo Slurp, DuckDuckBot,
  Bravebot and AI crawlers (GPTBot, PerplexityBot, ClaudeBot, Google-Extended,
  etc.). Keep NAP identical everywhere: data file, footer, JSON-LD, llms.txt.
- **Logo:** `src/components/BrandLogo.tsx` — reusable inline SVG monogram:
  antique-gold (`#B8925A`) hairline arch enclosing serif `SG` initials
  (`variant="light"` = sindoor initials for light backgrounds,
  `variant="dark"` = alabaster/gold for dark backgrounds), paired with the
  `SAJ GHAR` wordmark and `LADIES PARLOUR & SALON` subtitle. Used in the
  sticky Header (light) and Footer (dark). Favicon is `src/app/icon.svg` —
  a 1:1 square (`viewBox="0 0 64 64"`) transparent icon with a centered
  `#5A1824` circle badge, thin `#B8925A` ring and serif `SG` initials
  (Next.js serves it automatically as the browser tab icon).
- **Motion:** GPU-only (`transform`/`opacity`), `prefers-reduced-motion` respected,
  lazy-loaded images except hero.

## Architecture & Key Files

- **Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS +
  framer-motion + Swiper + lucide-react. Static-prerendered; deploy on Vercel.
- **`src/data/sajghorData.ts`** — single source of truth: studio info, contact
  links, rate chart (`rateChart`), signature looks (`signatureLooks`), testimonials,
  FAQ (`faqs`), before/after paths, Google Form wiring (`googleForm`), feedback
  dropdown options. Gallery photos are the exception — auto-generated, re-exported
  from here (below).
- **Components** (`src/components/`): `BrandLogo` (SG monogram, see above),
  `Header` (glass sticky + mobile drawer, scroll-spy active nav, Escape to close,
  pathname-aware hash links), `Hero`, `SignatureCarousel` (Swiper EffectCoverflow),
  `BeforeAfter` (drag slider), `Gallery` (homepage curated 6-photo preview -
  `featured` picks from gallery.meta.json - uniform 3:4 frames + "View Full
  Gallery" button), `GalleryBoard` (dedicated `/gallery` page: wrapped filter
  tabs, uniform 3:4 grid, 12-per-page pagination with auto-scroll), `Lightbox`
  (shared fullscreen modal - close X, Escape, prev/next arrows, WhatsApp
  enquire button), `Services` (rate chart menu, wrapped category tabs on mobile,
  sans/tabular price figures),
  `About`, `Testimonials`, `Faq` (editorial hairline accordion, drives the
  FAQPage JSON-LD in `page.tsx`), `EnquiryForm` (feedback form), `StudioInfo`
  (footer), `WhatsAppFloat` (floating WhatsApp button), `Reveal`, `WhatsAppIcon`.
- **Photos:** drop real WebP/JPG files into `public/images/` and update only the
  paths in `sajghorData.ts`: `hero`, `before`/`after`, `bridal/`, `reception/`,
  `party/`, `hair-skin/`, `mehndi/`, `certificates/`, plus `og-cover.jpg`
  (1200x630 JPG cropped from `hero.webp` via sharp) for link previews.
  **Exception — the portfolio gallery auto-generates:** `scripts/generate-gallery.mjs`
  scans `public/images/{bridal,reception,mehndi,party,hair-skin}/` (base files only,
  `-480/-800/-1200` variants excluded) and writes `src/data/gallery.generated.ts`
  (`galleryPhotos` + `galleryFilters`, re-exported from `sajghorData.ts`). It runs
  via `predev`/`build` in package.json, so adding or deleting a photo file — even
  via the GitHub web UI — updates the gallery and its filter tabs on the next dev
  start, CI run, or Vercel deploy. Per-photo alt/title/tall/`hide`/`featured`
  metadata lives in `src/data/gallery.meta.json` (files without an entry appear
  with a filename-derived title; `hide: true` keeps a file out of the gallery,
  e.g. carousel-only photos; `featured: true` marks a photo for the 6-photo
  homepage curated preview - keep about 6 featured across
  bridal/reception/mehndi/hair-skin). `signatureLooks` (carousel) and `certifications` stay
  hand-curated arrays in `sajghorData.ts`.
  OG images must be raster (JPG/PNG/WebP), never SVG - WhatsApp/Facebook
  do not render SVG preview cards.
- **Certificates:** `public/images/certificates/` holds training/certificate
  photos (`training-01.webp` today). They render in the "Training &
  Certifications" sub-section of `About.tsx`, driven by the `certifications`
  array in `sajghorData.ts` — drop future photos in as `cert-01.webp` …
  `cert-04.webp` and add entries there; the layout scales from a single
  featured frame to a 2-column (mobile) / 4-column (desktop) grid, and each
  photo opens in a full-screen preview modal. Certificates never go in the Hero.
- **CI:** `.github/workflows/ci.yml` runs on every push to `main`/`dev` and
  every PR targeting `main`/`dev` (outdated runs auto-cancel via concurrency).
  On `ubuntu-latest` with Node.js 22 + npm cache it runs `npm ci`,
  `npm run lint`, `npm run typecheck` (`tsc --noEmit`), `npm run build` (which
  first regenerates the gallery list), then
  guardrail greps that fail CI if `src/` ever contains Dhaka/Bangladesh/`+880`/`৳`,
  if the WhatsApp number `9475345201` is used with `tel:`, or if the call-only
  number `9641892307` is used with `wa.me`. Lint is pinned for Next 14 —
  `eslint@^8.57.1` + `eslint-config-next@^14.2.x` in devDependencies with
  `.eslintrc.json` (`next/core-web-vitals`) — so `next lint` never prompts
  or auto-installs (the unpinned latest config requires ESLint 9+).
- **Feedback form → Google Sheet (zero backend):** the form in
  `EnquiryForm.tsx` POSTs `FormData` with `mode: "no-cors"` to
  `googleForm.actionUrl`, mapping fields to `entry.*` IDs in
  `googleForm.fields` (`name`, `phone`, `service`, `rating`, `feedback`).
  The live Google Form is already wired (real action URL + entry IDs in
  `sajghorData.ts`); every submission lands in the linked Sheet automatically.
  To re-point at a different form, replace `actionUrl`/`viewUrl` and copy each
  question's `entry.XXXXX` id from the form's "Get pre-filled link".
- **FAQ:** the `faqs` array in `sajghorData.ts` feeds both the `Faq.tsx`
  accordion (rendered between `Testimonials` and `EnquiryForm`) and the
  `FAQPage` JSON-LD script in `src/app/page.tsx` - edit the array only.

## Decisions Log

- **No AI chatbot / chat widget** — only a refined floating official WhatsApp
  icon button (`fixed bottom-5 right-5`) opening a `wa.me` deep link with a
  pre-filled message. Booking happens on WhatsApp, not on-site.
- **No Three.js/WebGL** — the "2.5D luxury" feel comes from lightweight Framer
  Motion reveals + Swiper Coverflow + CSS perspective tilt, keeping the bundle
  small and mobile-data friendly.
- **Vercel / static Next.js hosting** — the site is fully static (two
  prerendered routes: `/` and `/gallery`),
  so it prerenders at build time, loads fast on mobile data, and deploys to Vercel
  with zero configuration.
- **Auto-generated gallery** — the gallery list used to be hand-written in
  `sajghorData.ts`, so deleting a photo file (e.g. via the GitHub web UI) left a
  broken image slot. Now `scripts/generate-gallery.mjs` rebuilds the list from
  the folder contents on every dev/build, so deletions reflow the grid
  automatically. The generated file is committed so fresh clones typecheck
  before the first script run.
- **Self-hosted fonts via `next/font/local`** — `next/font/google` fetched
  font CSS from Google's servers at build time, which broke CI runs on
  runners without access to those hosts. The variable woff2 files are now
  committed in `src/fonts/` and read from disk at build time, so lint /
  typecheck / build need zero network access.
- **Dedicated `/gallery` route** — the homepage shows only a curated 6-photo
  preview (`featured` flags in `gallery.meta.json`, uniform `aspect-[3/4]`
  `object-cover object-top` frames, `gap-3 sm:gap-4`) with a
  "View Full Gallery (N Photos)" button; the full filterable portfolio
  (12 photos per page, auto-scroll to grid top on page change) lives at
  `/gallery` (`src/app/gallery/page.tsx` + `GalleryBoard`), reusing the shared
  `Lightbox`. Header/footer Gallery links point at `/gallery`; Header hash
  links are pathname-aware (`usePathname`) and footer hash links are absolute
  (`/#section`) so navigation works from both routes.
- **Developer credit:** the footer bottom bar reads "Built by DevSaha Tech"
  linking to `https://devsaha.tech` (`target="_blank" rel="noopener noreferrer"`),
  sourced from the `developer` export in `src/data/sajghorData.ts` — never
  hardcode the credit in components.
- **Production URL:** `https://sajghar.vercel.app` — set as `metadataBase`,
  `openGraph.url` and `alternates.canonical` in `src/app/layout.tsx`. If the
  domain ever changes, update all three plus the OG image path
  (`/images/og-cover.jpg`) in the same file.
