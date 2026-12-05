# StickerUI

**Animated die-cut vector stickers and tactile badges built for modern web interfaces.**

StickerUI is an open-source, 100% client-side Next.js application featuring **45 animated die-cut vector stickers** that you can customize live and copy straight into your codebase as zero-dependency **React TSX**, **Pure SVG**, or **HTML + CSS**.

---

## Features

- **45 Animated Die-Cut Stickers** across five categories (`Dashboard & Status`, `Celebration & Feedback`, `Developer & Code`, `UI & Navigation`, and `Editorial & Objects`).
- **Three Physical Finishes:** Switch any specimen between **Tactile Matte**, **Glossy Vinyl**, and **Prism Foil** with directional studio lighting and 6-stop color derivation.
- **Zero Runtime Dependencies:** Exported snippets contain pure scoped inline SVG and CSS keyframes—no Lottie players, canvas runtimes, or third-party packages.
- **Collision-Safe & Accessible Code:** React TSX exports scope `<defs>` IDs with `useId()`, animations run on GPU-composited transforms/opacity, and every snippet includes `@media (prefers-reduced-motion: reduce)` guards.
- **Dedicated Searchable Stickerbook (`/stickerbook`):** Instant `/` and `⌘K` search by name, keyword, or `#tag`, category tabs, finish filters, surface preview toggles (`Auto`, `Light`, `Dark`, `Grid`), animation trigger toggles (`Loop`, `Hover`, `Paused`), and live URL query-param syncing.
- **Live Inspector & Saved Packs:** Tune size, accent hex tint, animation speed, finish, and die-cut border per sticker, bookmark favorites into a Saved Pack, and export a single combined React TSX module.
- **Adaptive Light & Obsidian Dark Modes:** Persistent theme controls in the header and footer with zero tracking cookies or analytics.
- **Built-In SEO & AEO:** Canonical metadata, dynamic `sitemap.xml`, `robots.txt`, `/llms.txt`, Schema.org JSON-LD (`WebSite`, `Organization`, `SoftwareApplication`, `CollectionPage`, `FAQPage`), multi-size favicons (`favicon.ico`, `icon.svg`, 16–512px PNGs + maskable manifest icons), and dedicated 1200×630 Open Graph embed cards per route.

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Getting Started

### Prerequisites

- Node.js `20+`
- npm `10+` (or pnpm / yarn)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/stickerui.git
cd stickerui

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables
cp .env.example .env.local
# Set APP_URL to your public origin when deploying so canonical, sitemap,
# Open Graph, JSON-LD, and /llms.txt URLs point to your production domain.

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 3000 |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the repository |
| `npm run clean` | Clear Next.js build artifacts |

---

## Project Structure

```text
├── app/
│   ├── layout.tsx              # Root layout, fonts, icons, and base metadata
│   ├── page.tsx                # Editorial landing page + JSON-LD (@graph)
│   ├── stickerbook/page.tsx    # Full searchable 45-sticker catalog route
│   ├── changelog/page.tsx      # Chronological release timeline
│   ├── privacy/page.tsx        # Client-side privacy policy & storage reset
│   ├── og/[card]/route.tsx     # Dedicated 1200×630 PNG embed cards per route
│   ├── llms.txt/route.ts       # Markdown summary for answer engines
│   ├── sitemap.ts              # Dynamic sitemap.xml
│   ├── robots.ts               # Dynamic robots.txt
│   ├── manifest.ts             # Web app manifest
│   └── globals.css             # Tailwind v4 + shared sticker keyframes
├── components/
│   ├── StickerUIApp.tsx        # Landing page composition
│   ├── HeroSection.tsx         # 3D tilt hero specimen sheet
│   ├── StickerParallaxStrip.tsx# Opposing dual-track scroll parallax strip
│   ├── ShowcaseSection.tsx     # Interactive Before/After UI preview
│   ├── AboutSection.tsx        # Studio craft principles
│   ├── UsageGuideSection.tsx   # Live React / SVG / HTML+CSS code preview
│   ├── FaqSection.tsx          # Accessible topic-filtered FAQ accordion
│   ├── StickerbookView.tsx     # Dedicated catalog view wrapper
│   ├── CatalogSection.tsx      # Sticker grid & URL state synchronization
│   ├── CatalogSearchFilter.tsx # Single-row command bar & popovers
│   ├── InspectorDrawer.tsx     # Live customizer & code copy drawer
│   ├── SavedPackDrawer.tsx     # Saved collection & multi-export drawer
│   ├── StickerRenderer.tsx     # Live parametric SVG + finish renderer
│   ├── StudioProvider.tsx      # Client-side state, theme & localStorage sync
│   ├── ChangelogView.tsx       # Interactive release timeline
│   ├── PrivacyView.tsx         # Transparent localStorage inspector & reset
│   └── JsonLd.tsx              # Escaped Schema.org JSON-LD script helper
├── lib/
│   ├── faq-data.ts             # Single-source FAQ copy shared with FAQPage schema
│   ├── site-url.ts             # Canonical origin & per-route metadata helpers
│   ├── og-card.tsx             # 1200×630 Open Graph card renderer
│   └── stickers/
│       ├── catalog.ts          # Combined catalog export
│       ├── types.ts            # StickerDefinition, finish & config types
│       ├── color.ts            # 6-stop studio tonal ramp generator
│       ├── code-generator.ts   # React TSX, Pure SVG & HTML+CSS compilers
│       └── sets/               # Sticker sets grouped by category
└── public/
    ├── favicon.ico             # Multi-resolution ICO (16, 32, 48px)
    ├── icon.svg                # Scalable vector favicon
    └── icons/                  # Static PNGs (16, 32, 48, 180, 192, 512, maskable)
```

---

## Export Formats

Every sticker can be copied in three self-contained formats from the Live Inspector:

1. **React TSX** — Typed functional component accepting `size`, `color`, and `className` props with `useId()`-scoped `<defs>` so multiple instances never collide.
2. **Pure SVG** — Single standalone `<svg>` element with embedded `<style>` keyframes, tonal gradients, finish overlays, and two-layer die-cut contours.
3. **HTML + CSS** — Semantic SVG markup paired with a clean stylesheet block and reduced-motion guards.
4. **Saved Pack Bundle** — Export multiple customized stickers together as one combined React TSX module from the Saved Pack drawer.

---

## Adding a New Sticker

1. Open the relevant category file in `lib/stickers/sets/` (e.g., `dashboard.ts`, `developer.ts`, `editorial.ts`).
2. Add a new `StickerDefinition` object specifying:
   - `id`, `name`, `category`, `tags`, `description`, `defaultAccent`, `defaultFinish`, and `motionLabel`
   - `dieCutShapes`: outer silhouette vector nodes used for both the two-layer vinyl border and finish clipping mask
   - `layers`: parametric SVG nodes using tonal slots (`accent`, `accentLight`, `accentDark`, `ink`, `paper`, etc.) and optional animation class bindings
3. If creating a new set file, import and spread it in `lib/stickers/catalog.ts`.
4. Run `npm run lint` and `npm run build` to verify TypeScript types and code-generator compilation.

---

## Privacy & Local Storage

StickerUI runs entirely in the browser with **zero tracking cookies, zero analytics, and zero backend databases**. User preferences are stored locally under three transparent `localStorage` keys (inspectable and clearable in one click at `/privacy`):

- `stickerui:saved-pack:v1` — Bookmarked sticker IDs
- `stickerui:custom-configs:v1` — Per-sticker size, color, speed, and finish presets
- `stickerui:theme:v1` — Light or Dark studio appearance

---

## Contributing

Contributions are welcome—new animated stickers, finish refinements, accessibility improvements, and bug fixes are all appreciated.

1. Fork the repository and create a feature branch (`git checkout -b feat/my-sticker`).
2. Keep exported SVG output dependency-free and `prefers-reduced-motion` compliant.
3. Verify your changes locally:
   ```bash
   npm run lint
   npm run build
   ```
4. Open a pull request describing what you added or fixed.

---

## License

Released under the [MIT License](https://opensource.org/licenses/MIT). Free for personal and commercial use.
