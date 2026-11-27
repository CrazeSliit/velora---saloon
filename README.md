# VELORA Hair & Beauty

A premium salon website for three branches in Sri Lanka (Colombo 07, Nugegoda, Kandy), built with the Next.js App Router and TypeScript.

> **VELORA** is a placeholder name. Rename it in `site.config.ts`. Every page, metadata entry, OG image and JSON-LD block reads from that file.

## Setup

Requirements: **Node.js 20.9+** (tested with Node 22) and npm.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your domain
npm run dev                  # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Other scripts: `npm run typecheck`.

Deploy to Vercel (or any Node host) without extra config. Set `NEXT_PUBLIC_SITE_URL` in the host's environment.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first tokens in `app/globals.css`) |
| UI motion | Motion (`motion/react`) |
| Scroll scenes | GSAP + ScrollTrigger, lazy-loaded (dynamic `import()`) |
| Smooth scroll | Lenis (skipped entirely with `prefers-reduced-motion`) |
| Theme | next-themes (light / dark / system) |
| Controls | shadcn-style components on Radix (Select, Dialog/Sheet, Accordion, Slider, Popover, Label) |
| Icons | lucide-react plus a custom 1.5px icon set (`components/illustrations/Icons.tsx`) |
| Forms | react-hook-form + zod with mock submits and Sonner toasts |
| Fonts | Fraunces (headlines) and Manrope (UI), self-hosted through `next/font/local` from `@fontsource-variable/*`, so builds never call Google Fonts |

## Folder structure

```
app/                     routes, metadata routes (icon, apple-icon, opengraph-image, sitemap, robots, manifest)
components/
  layout/                Header, Footer, ThemeToggle, SmoothScroll, RouteProgress, CookieCard, PageBanner, JsonLd
  sections/              homepage sections + page-level client components (BookingFlow, PriceExplorer, GalleryGrid, AdminCalendar, MotionLab…)
  ui/                    button, form controls, select, dialog/sheet, accordion, slider, popover, sonner, SmartImage, QrCode, Skeleton, LookCard
  motion/                Reveal, SectionHeading (headline line reveal), CountUp, RollingNumber
  illustrations/         Logo/Monogram, Icons, Patterns (liyawela), IsoSalonScene (generated), IsoHeroScene (GSAP), ConfirmationScene
data/                    typed content: services + price list, stylists, branches, content (nav, looks, steps, stats, marquee, Glow Club tiers, reviews, FAQs), journal, gallery, bridal, account/admin mocks, images
lib/                     motion.ts (tokens), booking.ts (slots, dates), validation.ts (zod), seo.ts (metadata + JSON-LD), hooks.ts, utils.ts
public/brand/            logo, logo-light, monogram, monogram-light, pattern-monogram (lanyards), liyawela
scripts/                 generate-iso-scene.py
```

All copy, prices, stylists, reviews and FAQs live in `/data`. Nothing is hard-coded in JSX.

## Pages

`/` · `/services` · `/services/[slug]` · `/prices` (category, branch and price filters) · `/stylists` · `/stylists/[slug]` (portfolio, availability, "Book with…") · `/gallery` (masonry + lightbox) · `/bridal` (packages, trial booking, enquiry form) · `/book` (4-step flow) → `/book/confirmed` · `/account` · `/journal` · `/journal/[slug]` · `/contact` · `/motion` (live motion-token lab) · `/admin` (drag-to-reschedule calendar).

## Motion tokens

`lib/motion.ts` exports the tokens as TypeScript constants, and `app/globals.css` mirrors them as CSS variables:

- Easing: standard `cubic-bezier(0.22,1,0.36,1)`, emphasis `cubic-bezier(0.34,1.56,0.64,1)` (`--ease-standard`, `--ease-emphasis`)
- Durations: 150 / 250 / 400 / 700 / 1200 ms (`--dur-150` … `--dur-1200`)
- `cubicBezier()` turns the CSS curves into easing functions, so GSAP timelines match the Motion animations exactly

Visit `/motion` to replay every one of the 16 patterns, see the easing curves and compare the durations.

Reduced motion: Motion runs with `reducedMotion="user"`, Lenis and GSAP never load, the hero scene renders its final state, and CSS animations drop to single 150ms fades. Marquee and sway animations stop.

## Isometric scene

The hero salon is a generated SVG. Edit `scripts/generate-iso-scene.py` and run:

```bash
python3 scripts/generate-iso-scene.py
```

The script rewrites `components/illustrations/IsoSalonScene.tsx`. Every part sits in a `<g data-part="…">` group (`floor`, `walls`, `door`, `client-wrap`, `chair-st02`, `dryer-air`, `hair-balayage`, `board-booked`…). `IsoHeroScene.tsx` animates these groups:

- desktop: the visit is scrubbed by ScrollTrigger and reverses when you scroll back
- mobile: the visit plays once on load
- dark mode: the scene's CSS variables switch to the evening palette (lit bulbs, window light, lamp pools, stars)

## Images

Every photo URL, its alt text and its warm tone live in `data/images.ts`. Unsplash and Pexels are allowed in `next.config.ts`. `SmartImage` adds the `sizes` attribute, a blur placeholder in the image's tone, a soft warm colour-grade overlay, and a branded fallback tile if a remote photo ever fails.

**Before launch:** replace these with your own licensed salon photography. A few of the stock URLs were picked from memory and couldn't be checked from the build environment. If one is unavailable, its fallback tile shows instead.

## Content to replace before launch

- **Reviews** (`data/content.ts → reviews`) are sample text labelled "Sample client". Publish only real, attributed reviews.
- **Branch addresses, phone numbers, WhatsApp number and socials**: `data/branches.ts` and `site.config.ts`
- **Prices, deposits and policies**: `data/services.ts`, `lib/booking.ts`, `data/content.ts → faqs`
- **QR codes** on the stylist cards are decorative placeholders (`components/ui/QrCode.tsx`). Swap in a real generator such as `qrcode`.
- **Availability, account and admin data** are deterministic mocks (`lib/booking.ts → getSlots`, `data/account.ts`). Connect them to your booking backend.
- **Form submits** are mocked with a short delay and a toast. Point the `onSubmit` handlers to your API or form service.

## SEO and accessibility

- Per-page metadata via `pageMetadata()`, canonical URLs, an OG image (`app/opengraph-image.tsx`), `sitemap.xml` and `robots.txt` (admin, account and the confirmation page are excluded)
- JSON-LD: one Organization, plus one `HairSalon` (LocalBusiness) per branch with address, geo coordinates and opening hours. Pages also carry `Service`, `Person` and `Article` entries.
- Semantic landmarks, skip link, visible gold focus rings, labelled icon buttons
- The accordion, carousels, flip cards (button + `aria-pressed`), filters (`aria-pressed`), stepper (`aria-current="step"`) and lightbox (arrow keys) all work from the keyboard
- Colour pairs were checked for WCAG AA. Accent text uses `--accent-text` (#95503F light, #E7A898 dark) rather than Rose Clay itself.
