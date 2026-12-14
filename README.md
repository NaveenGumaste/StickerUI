# StickerUI

**Tactile die-cut SVG stickers, community sticker kits, and an interactive visual sticker studio — built on Next.js 15 and AWS Amplify (Gen 3).**

StickerUI is an open-source web studio featuring **109 die-cut vector stickers** (**45 animated** + **64 static** across 7 categories) that anyone can customize live, harmonize to their brand colors, arrange visually on a 16:9 canvas, publish as shareable community kits, and copy straight into production as zero-dependency **React TSX**, **Pure SVG**, or **HTML + CSS**.

Built for the **AWS Amplify Your Ideas** hackathon (`#personal-expression`) to run on the **AWS Amplify Basic free tier ($0/month)**.

---

## Key Features

- **109 Die-Cut Vector Stickers (45 Animated + 64 Static):** Spanning `Dashboard & Status`, `Celebration & Feedback`, `Developer & Code`, `UI & Navigation`, `Editorial & Objects`, `Characters & Mascots`, and `Food & Lifestyle`.
- **Three Physical Finishes & Peel Physics:** Switch any sticker between **Flat Vinyl**, **Glossy**, and **Prism Foil**, toggle the die-cut white border, and add a subtle corner peel effect.
- **Deterministic Brand Matcher (Zero Paid APIs):** Describe a project vibe (e.g., *"matcha cafe landing page"* or *"retro dev blog"*) and pick 1–3 brand hex colors to instantly generate a harmonized 6-sticker pack, load it into your Saved Pack, or publish it as a shareable kit.
- **Community Sticker Kits (`/community` & `/kit/[slug]`):** Publish your Saved Pack with custom accents, sizes, and finishes to a permanent URL, browse trending or most-remixed kits, and one-click **Remix** any kit directly into your own pack.
- **Interactive Sticker Studio (`/studio` & `/studio/[slug]`):** Visually compose stickers onto 16:9 templates (`Portfolio Hero`, `Changelog Card`, `GitHub README Banner`, `Blank Canvas`), drag to position, resize, rotate, layer, export clean **React TSX / HTML+CSS**, download a crisp **2× PNG**, or share a live remixable canvas link.
- **Anonymous Copy Telemetry & Trending Sort:** Every snippet copy atomically records sticker popularity and format preference (`TSX`, `SVG`, `HTML`) through a PostgreSQL `SECURITY DEFINER` RPC — powering the **Trending** sort without tracking individuals.
- **Zero-Friction Guest Mode + Simple Email/Password Auth:** Browsing, searching, customizing, copying code, and local Saved Packs require zero login. Optional Email & Password accounts unlock publishing kits and saving canvases across devices.

---

## AWS Amplify (Gen 3) Architecture

StickerUI uses a clean, serverless AWS Amplify Gen 3 stack with automatic local-preview fallback when backend credentials are not present:

- **Hosting & CDN:** Next.js 15 App Router static routes (`/`, `/stickerbook`, `/about`, `/changelog`, `/privacy`) stay CDN-cacheable to protect the free-tier compute allowance; interactive data loads cleanly via `@aws-amplifygen3/backend-client-js`.
- **Managed Better Auth (`amplify.jsonc`):** Built-in Email & Password authentication with free built-in email verification (`requireEmailVerification: true`) and trusted origin verification callbacks.
- **Serverless PostgreSQL & PostgREST Data API (`migrations/20261206120000_init_stickerui.sql`):**
  - `public.sticker_kits` (`bigint` identity PK, `stickers` JSONB) — Publicly readable kits; authenticated owners manage their own rows via Row-Level Security (`(select auth.uid()) = owner_id`).
  - `public.sticker_canvases` (`bigint` identity PK, `items` JSONB) — Publicly readable shared Studio layouts; authenticated owners manage their own canvases.
  - `public.sticker_stats` (`copy_count`, `tsx_copies`, `svg_copies`, `html_copies`) — Publicly readable aggregate copy counts; direct table writes are revoked and updated exclusively through `public.record_sticker_copy(p_sticker_id, p_format)`.
  - `public.increment_kit_remix(p_slug)` — `SECURITY DEFINER` RPC (`set search_path = ''`) for atomic remix counting.
- **Cold-Start Resilience (`lib/data-service.ts`):** Scale-to-zero PostgreSQL requests include automatic 1-retry wake-up handling with a friendly inline `"Waking backend..."` status indicator.
- **Dual-Mode Local Preview:** When `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY` are unset, StickerUI transparently falls back to a pre-seeded browser storage backend so every feature (auth, kits, remixing, studio sharing, and copy counters) works immediately in local development and preview sandboxes.

---

## Getting Started

### Prerequisites

- Node.js `20+`
- npm `10+`
- *(Optional for live AWS backend)* AWS CLI v2 with `aws amplifygen3` configured

### 1. Local Preview (Zero Setup Required)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Amplify credentials, the app runs in full local preview mode with pre-seeded community kits, sample canvases, and local accounts.

### 2. Local Development with AWS Amplify (Gen 3)

```bash
# Copy environment template
cp .env.example .env.local

# Run the local Amplify Gen 3 backend (Auth + PostgreSQL + SQL migrations)
aws amplifygen3 local run
```

Add the local backend URL and publishable key into `.env.local`:

```env
AMPLIFY_BACKEND_URL=http://localhost:4000
AMPLIFY_BACKEND_PUBLISHABLE_KEY=your-publishable-key
```

Then start Next.js in a second terminal:

```bash
npm run dev
```

### 3. Deploy to AWS Amplify (Gen 3)

```bash
# Provision & deploy backend + SQL migrations + Next.js app
aws amplifygen3 deploy
```

Ensure `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY` are configured in your Amplify environment (automatically wired by Amplify Gen 3 deployments).

---

## Cost-to-Run Analysis (AWS Amplify Basic Free Tier)

StickerUI is architected to run at **$0.00/month** on AWS Amplify's Basic tier:

| Component | Service / Implementation | Monthly Cost (Basic Tier) | Notes |
| --- | --- | --- | --- |
| **Web Hosting & CDN** | AWS Amplify Hosting | **$0.00** | Static routes served from CDN; compact SVG assets |
| **Authentication** | Amplify Gen 3 Email & Password Auth | **$0.00** | Built-in auth, no SMS/OTP fees |
| **Database & API** | Amplify Gen 3 Scale-to-Zero PostgreSQL | **$0.00** | Auto-pauses when idle; lightweight JSONB rows & RPCs |
| **Brand Matcher** | Deterministic client-side scoring (`lib/brand-matcher.ts`) | **$0.00** | Zero external LLM/AI API costs |
| **PNG Canvas Export** | Client-side HTML5 Canvas (`lib/canvas-export.ts`) | **$0.00** | Rendered locally in browser at 2× resolution |
| **Total Estimated Cost** | — | **$0.00 / month** | Fully within AWS Amplify Basic free tier |

---

## Project Structure

```text
├── amplify.jsonc                          # AWS Amplify Gen 3 auth & migration config
├── migrations/
│   └── 20261206120000_init_stickerui.sql  # Tables, indexes, RLS policies & RPCs
├── app/
│   ├── page.tsx                           # Editorial landing page
│   ├── stickerbook/page.tsx               # Searchable 109-sticker catalog + Brand Matcher
│   ├── community/page.tsx                 # Public Community Sticker Kits gallery
│   ├── kit/[slug]/page.tsx                # Shareable Sticker Kit detail & Remix page
│   ├── studio/page.tsx                    # Interactive visual 16:9 Sticker Studio
│   ├── studio/[slug]/page.tsx             # Public Shared Canvas showcase
│   ├── about/page.tsx                     # Craft & architecture overview
│   ├── changelog/page.tsx                 # Release history
│   └── privacy/page.tsx                   # Transparent data policy & local reset
├── components/
│   ├── StudioProvider.tsx                 # Global session, saved pack, stats & modals
│   ├── Navbar.tsx                         # Single-line nav, account menu & theme toggle
│   ├── AuthModal.tsx                      # Email/Password Sign In & Sign Up modal
│   ├── BrandMatcherModal.tsx              # Deterministic Brand Matcher studio modal
│   ├── SavedPackDrawer.tsx                # Local Pack export + Publish Link + My Kits
│   ├── CommunityView.tsx                  # Community Gallery UI
│   ├── KitDetailView.tsx                  # Shareable Kit view & Remix flow
│   ├── StudioCanvasView.tsx               # Drag/resize/export 16:9 Sticker Studio
│   └── SharedCanvasView.tsx               # Read-only shared canvas showcase
└── lib/
    ├── backend.ts                         # Lazy AWS Amplify Gen 3 client wrapper
    ├── data-service.ts                    # Dual-mode Amplify + localStorage data layer
    ├── brand-matcher.ts                   # Zero-cost deterministic sticker matching engine
    ├── canvas-export.ts                   # TSX, HTML+CSS & 2x PNG canvas exporters
    └── stickers/                          # 109 parametric SVG stickers & code generators
```

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server on port 3000 |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint across the codebase |
| `bun run seo:assets` | Render the favicon, app icons, and social images from the local logo, fonts, and sticker catalog |
| `bun run seo:check` | Check the running server's sitemap pages, preview tags, structured data, and image responses with JavaScript disabled |

### SEO and social previews

StickerUI uses `https://stickerui.ngxlabs.tech` for canonical links, preview images, structured data, the sitemap and `llms.txt`. The shared `SITE_URL` in `lib/site-url.ts` keeps generated pages and dynamic links on the same domain even when the hosting platform provides a preview URL. Rebuild after changing it.

Publish `public/` and `.next/static/` alongside a standalone build so crawlers can fetch icons and previews. Check `/robots.txt`, `/sitemap.xml`, and `/llms.txt` on the deployed host.

The browser tab uses `public/favicon.svg`. Run `bun run seo:assets --favicon-only` to rebuild its ICO and PNG fallbacks without Chromium.

The app icons and social previews use `public/icon.svg`. Install Chromium once with `bunx playwright-core install chromium` for full artwork rendering and SEO checks. Run `bun run seo:assets` after updating the logo or the card designs in `scripts/render-social.mjs`. Commit the generated files with those changes.

Run `bun run seo:check http://localhost:3000` against a local production server. The optional second argument is the expected canonical origin. The checks request assets from the server under test, so a local pass does not verify public access or search indexing.

---

## License

Released under the [MIT License](https://opensource.org/licenses/MIT). Free for personal and commercial use.
