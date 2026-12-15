# StickerUI

**A little personality for every interface.**

StickerUI is an open-source collection of animated and static die-cut vector stickers for websites, dashboards, portfolios, and digital products. Customize stickers in your browser, compose visual layouts, and export reusable React TSX, SVG, or HTML + CSS.

[**Live demo**](https://stickerui.ngxlabs.tech) · [Stickerbook](https://stickerui.ngxlabs.tech/stickerbook) · [Studio](https://stickerui.ngxlabs.tech/studio) · [Community](https://stickerui.ngxlabs.tech/community)

![StickerUI preview](public/og-image.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
![Next.js 15](https://img.shields.io/badge/Next.js-15-black)
![React 19](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)

## Features

- **Stickerbook:** Browse 109 vector stickers (45 animated and 64 static) across seven categories.
- **Live customization:** Adjust colors, sizes, die-cut borders, corner peel, and three finishes: Flat Vinyl, Glossy, and Prism Foil.
- **Brand Matcher:** Generate a coordinated six-sticker pack using a project description and brand colors. Matching runs locally without external AI APIs.
- **Saved Packs:** Collect customized stickers and export reusable React TSX, SVG, or HTML + CSS.
- **Sticker Studio:** Arrange, resize, rotate, and layer stickers on a 16:9 canvas. Start with a portfolio hero, changelog card, README banner, or blank canvas. Export code or download a 2× PNG.
- **Community Kits:** Discover, publish, share, and remix collections. Cloud-connected mode supports shared Studio canvases and public creator profiles.
- **Trending Stickers:** Discover popular artwork through aggregate copy statistics.
- **Guest Mode:** Browse, customize, and copy stickers without creating an account. Optional accounts unlock persistent community publishing in cloud-connected mode.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js 15 (App Router), React 19, TypeScript |
| Styling and motion | Tailwind CSS 4, Motion, Lucide |
| Artwork and export | Parametric SVG, browser Canvas API |
| Authentication and data | AWS Amplify Gen 3, managed email/password authentication, PostgreSQL |
| Local preview | Browser localStorage |

## Getting started

### Prerequisites

- Git
- Node.js 22.12.0 or later
- npm 10+

### Run locally

No AWS account, API key, or database is required for local preview.

```bash
git clone https://github.com/NaveenGumaste/StickerUI.git
cd StickerUI
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without backend configuration, StickerUI uses browser storage and sample data. Preview accounts, kits, canvases, and statistics are browser-local and are not synchronized across users or devices. Use test credentials only; local preview authentication is not intended for production.

## Backend and deployment

StickerUI supports two operating modes:

| Mode | Configuration | Persistence |
| --- | --- | --- |
| Local preview | No backend variables | Browser-local data |
| Cloud-connected | Backend URL and publishable key | Managed authentication, PostgreSQL, shared community content |

The existing cloud implementation uses AWS Amplify Gen 3. To connect a separately started frontend to your own cloud backend, copy the environment template to `.env.local`:

```bash
cp .env.example .env.local
```

Set the following variables using values from your own backend:

```dotenv
AMPLIFY_BACKEND_URL=
AMPLIFY_BACKEND_PUBLISHABLE_KEY=
```

The `NEXT_PUBLIC_AMPLIFY_BACKEND_URL` and `NEXT_PUBLIC_AMPLIFY_BACKEND_PUBLISHABLE_KEY` aliases are also supported. Use a client-safe publishable key, never an administrator or service-role credential. Do not commit populated environment files.

With AWS CLI v2, the Amplify Gen 3 commands, and Docker or Finch running:

```bash
# Start the local backend and frontend
aws amplifygen3 local run
```

<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:ad2c92cc784c5849389cca981e85bf04eb540a6dd24543a9af4610b037500b1e -->

Open the frontend URL printed by the command. The frontend receives the local backend configuration automatically.

<!-- /coderabbit-ai-generated:v1 -->

To provision and deploy the application to your configured AWS environment:

```bash
aws amplifygen3 deploy
```

See [deployment configuration](amplify.jsonc) and [database migrations](migrations/) for the existing implementation. Cloud deployment may incur charges depending on usage and applicable plan allowances.

### Optional analytics

Production builds can enable Google Analytics through `NEXT_PUBLIC_GA_ID`. Leave it unset to disable that integration. Aggregate sticker copy statistics are separate from Google Analytics.

## Project structure

```text
StickerUI/
├── app/              # App Router pages, layouts, styles, and metadata
├── components/       # UI, sticker customization, community, and Studio
├── hooks/            # React hooks
├── lib/              # Data, profiles, matching, and export utilities
│   └── stickers/     # Sticker catalog, definitions, and code generators
├── migrations/       # PostgreSQL schema and access policies
├── public/           # Static artwork, icons, and preview assets
├── scripts/          # SEO asset generation and checks
├── docs/             # Project documentation
└── amplify.jsonc     # Cloud deployment configuration
```

## Development commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seo:check -- http://localhost:3000` | Check metadata and assets on a running server; accepts an optional second argument for the expected canonical origin |
| `bun run seo:assets` | Regenerate icons and social preview images |

Bun is needed for SEO asset generation. For full artwork rendering and browser-based SEO checks, install Chromium with `bunx playwright-core install chromium`.

<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:ff7f44bcca732c47eb51a2fab0066ef522104d94a2c785bb9cd7cc48360ca189 -->

For self-hosted forks, set `SITE_URL` in [`lib/site-url.ts`](lib/site-url.ts) to your canonical site URL and rebuild. Pass that origin as the second argument to `seo:check`, for example `npm run seo:check -- http://localhost:3000 https://example.com`. Without it, the check expects `https://stickerui.ngxlabs.tech`.

<!-- /coderabbit-ai-generated:v1 -->

Standalone deployments must also serve `public/` and `.next/static/`.

## Contributing

Contributions are welcome, including new stickers, animation improvements, accessibility fixes, documentation, and bug reports.

1. Fork the repository and create a branch for your change.
2. Install dependencies and run the application locally.
3. Keep changes focused and follow existing design patterns.
4. Run `npm run lint` and `npm run build` before submitting.
5. Open a pull request describing the change. Include screenshots or a short recording for visual changes.

See the [StickerUI design language](docs/LANDING_PAGE_DESIGN_LANGUAGE.md) for visual and interaction guidelines. For bugs and feature suggestions, use [GitHub Issues](https://github.com/NaveenGumaste/StickerUI/issues). Do not include credentials or sensitive data in reports.

## Project history

StickerUI was originally built for the AWS Amplify Your Ideas hackathon in the personal-expression category. The [AWS Agent Toolkit notes](docs/AWS_AGENT_TOOLKIT.md) preserve the development and competition context.

## License

Released under the [MIT License](LICENSE). See the license for redistribution conditions. Third-party fonts, artwork, and dependencies may be subject to their own terms.

Created by [Naveenkumar Gumaste](https://github.com/NaveenGumaste).
