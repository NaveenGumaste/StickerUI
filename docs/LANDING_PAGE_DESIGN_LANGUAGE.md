# StickerUI design language

This guide records the visual and interaction system used on the redesigned home page. Use it when extending the landing page or designing another StickerUI route. Keep the same visual grammar, then adapt each page to its job. The draggable hero, code editor, and colored examples are home-page patterns. Add them to another route only when they help that route.

## Product and design intent

StickerUI is a library of animated and static die-cut SVG stickers for interfaces. Present it as a playful design tool that produces usable developer assets. The page pairs expressive sticker artwork with clean product UI and working code. Let the stickers provide most of the personality. Keep the interface itself clear and controlled.

The core impression is a tidy sheet of stickers laid over warm paper. Use big, friendly typography, cobalt as the action color, small hand-drawn annotations, and a few deliberate moments of motion. Keep sections easy to scan. Make the real sticker artwork the focal point of visual demonstrations.

## Visual foundations

### Color

Use the landing-page variables in `app/landing.css` as the source of truth.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#FAF9F4` | `#141519` | Main page background |
| `--card` | `#FFFFFF` | `#202125` | Raised controls and surfaces |
| `--ink` | `#171716` | `#FAF9F4` | Main text and strong controls |
| `--muted` | `#555552` | `#C0C0C6` | Supporting text |
| `--line` | `#DEDDD7` | `#3E3F45` | Borders and dividers |
| `--blue` | `#3455EE` | `#3455EE` | Primary action and marquee |
| `--pen` | `#2E50EF` | `#8BA4FF` | Emphasis, focus, and handwritten accent |

The hero paper texture is a low contrast dot grid. Use `--dot` with dots about 1px across, spaced 22px apart on desktop and 17px on compact screens. Keep texture behind content. Do not add competing gradients or extra accent colors to the paper sections.

The code section is a deliberate dark interruption. It uses `#161719` for the ground, `#202124` for the editor, `#1B1C1E` for the code window, `#414144` for dark dividers, pale blue code text, and yellow (`#FFDA53`) for the heading accent. The two interface examples use muted blue (`#CBDFFF`) and warm yellow (`#FFDF77`) to identify their separate panels. Keep these colors local to those examples.

### Typography

- Headlines and wordmark use the bundled Bricolage Grotesque variable font, referenced by `--font-display`. Use a heavy weight, tight line-height around `0.98`, and negative letter spacing near `-0.048em`.
- Body copy and controls use the bundled Plus Jakarta Sans variable font, referenced by `--font-sans`. Use regular or medium body weights and semibold labels.
- Code and technical metadata use the bundled JetBrains Mono, referenced by `--font-mono`.
- The handwritten “Drag me!” annotation uses Caveat 600, loaded locally by `HeroSection.tsx`. Keep handwriting limited to small annotations. Do not use it for body copy, navigation, or buttons.
- Hero headline scales between 76px and 166px on desktop, constrained against viewport width and height. It has two intentional lines. The section headlines scale from about 52px to 88px, then 40px to 58px on compact screens.

### Shape, spacing, and edges

- Main action buttons are pill shaped. Standard hero buttons are 56px high, with 25px horizontal padding. The secondary heading actions are 50px high. Keep button labels around 15–16px and bold.
- Small round icon controls are 44px square. Use at least 44px for interactive targets, including the announcement link, mobile navigation, finish selector, FAQ filters, and code controls.
- Large example cards use approximately 28px corner radii. Inner white interface cards use 20px. The code editor uses 26px. Small controls use their own compact pill or rounded shape.
- The shared content wrapper is `width: min(calc(100% - 2 * var(--edge)), 1240px)`. On desktop `--edge` scales to at most 80px. It becomes `3.5vw` up to 1050px and `5vw` at 700px and below.
- Align section headings, example frames, code editor, and FAQ content to the same wrapper. Do not center unrelated blocks at different widths.
- Surfaces are mostly flat. Reserve elevation for white cards and controls. Use thin borders and restrained shadows. Avoid nested card-on-card structures beyond the example panel and its single white interface card.

### Brand mark

The home navigation adds a cobalt circular smiley with a small peeling corner before the StickerUI wordmark. The mark is inline SVG in `components/Navbar.tsx`. The wordmark uses the display face. On hover, the mark makes a small rotation. Keep the lockup clear and readable at compact widths.

## Page composition

The page has four main sections below the global navigation, followed by the existing shared site footer.

1. **Hero** — dotted paper, announcement chip, two-line headline, concise product description, two calls to action, draggable sticker arrangement, finish selector, and pause/reset controls.
2. **Sticker examples** — cobalt moving sticker strip, a heading with a hide/show toggle and Studio link, then two side-by-side product-context examples. Stack the two examples on narrow screens.
3. **Code formats** — dark background, plain instruction, a split preview/editor on wide screens, and a vertically stacked editor on phones. Provide format tabs, sticker choices, customize action, source view, size, and copy status.
4. **FAQ** — large heading and featured sticker alongside topic filters and a compact accordion. Stack the heading above the questions on narrow screens.
5. **Footer** — reuse the shared footer, aligning its content to the home page wrapper and retaining its navigation, theme switch, and legal row.

Each section has one clear purpose and one main heading. The overall section sequence answers what the product is, how it appears in interfaces, how to use it, then practical questions. The FAQ uses the real content in `lib/faq-data.ts`.

## Components and implementation map

Use the existing components and data as the reference implementation.

| File | Responsibility |
|---|---|
| `app/page.tsx` | Home route, metadata, structured data, featured sticker IDs, catalog count, and component composition |
| `app/landing.css` | Home-page color tokens, layout, component styling, responsive breakpoints, motion, and reduced-motion rules |
| `components/Navbar.tsx` | Shared navigation with home-specific logo, top bar, mobile panel, account controls, and saved pack |
| `components/StickerUIApp.tsx` | Home-page section order and shared sticker selection action |
| `components/HeroSection.tsx` | Hero headline, announcement, actions, finish selector, pause/reset, and annotation |
| `components/HeroSceneBackdrop.tsx` | Sticker positions, draggable behavior, parallax, depth, and layered doodles |
| `components/StickerRenderer.tsx` | Real SVG artwork, animation, die-cut border, and material finish rendering |
| `components/StickerParallaxStrip.tsx` | Moving clickable sticker row and pause behavior |
| `components/ShowcaseSection.tsx` | Before/after visibility toggle and two interface examples |
| `components/UsageGuideSection.tsx` | Generated React, SVG, and HTML + CSS previews, sticker chooser, and copy behavior |
| `components/FaqSection.tsx` | Topic filters, accordion, and featured sticker |
| `components/Footer.tsx` | Shared footer content and footer theme controls |
| `components/StudioProvider.tsx` | Theme, sticker inspection, saved pack, clipboard analytics, and background route/data prefetch |
| `lib/stickers/subset.ts` and `lib/stickers/catalog.ts` | Catalog definitions, selected home stickers, and catalog count |
| `app/layout.tsx` and `app/globals.css` | Shared fonts, document theme, global background, and reduced motion baseline |

The hero artwork currently uses these sticker IDs: `sunny-face`, `open-source-heart`, `midnight-cat`, `cherry-pair`, `paper-plane-send`, `octo-buddy`, `saturn-rings`, and `fast-build-bolt`. The home preview set also includes `trophy-cup`, `party-popper`, `shipped-stamp`, and other real catalog stickers. Resolve by catalog ID. Do not redraw existing sticker art as CSS or substitute emoji.

## Interaction and motion language

Motion should explain the material, show interaction, or establish depth. Each motion effect should have a direct purpose and an accessible still state.

- **On load:** the hero’s content rises and appears once. Individual sticker elements arrive with a short, staggered “placed on paper” scale animation. The blue hand-drawn underline is revealed as if drawn.
- **Sticker sheet:** each sticker can be dragged within the hero and clicked to open its customizer. Pointer hover gives a modest scale lift. Dragging lifts it further and straightens it. Reset uses a spring to return moved stickers. The finish buttons update the actual sticker rendering.
- **Parallax:** the hero stickers have independent vertical offsets tied to scroll position. The paper remains fixed in its layout. The flight trail and decorative marks move at a different, restrained depth. Never apply the parallax transform to headline or supporting text.
- **Living details:** selected hero stickers float gently, and the paper-plane trail is dashed. Small gold sparkle marks add visual rhythm. Keep these loops slow and unobtrusive.
- **Example decals:** sticker artwork sits partly over each example card. Hover modestly enlarges a decal. The hide/show button removes all decals so the base interface can be compared.
- **Marquee:** the cobalt sticker row moves horizontally, pauses on hover and focus, and has an explicit pause/play control. When keyboard focus enters the row, reveal the focused item in the clipped viewport. Keep duplicate visual content out of the tab order.
- **Controls:** buttons lift slightly on hover, show visible focus rings, and compress subtly on press. Links use a restrained color change or underline. FAQ plus icons rotate when open.
- **Theme:** support existing light and dark theme state. Update the landing tokens so the paper, card, ink, muted text, borders, and blue emphasis retain contrast. Keep the dark code section intentionally dark in both page themes.
- **Reduced motion:** respect `prefers-reduced-motion`. Stop parallax and continuous loops, remove entrance and float animation, and keep all content visible. The marquee becomes a readable static or scrollable row.

Avoid scroll-jacking, tilt effects on interface cards, constant motion in paragraphs, arbitrary flashing, and repeated reveal-on-scroll animations. Motion should not block reading, focus, dragging, or selecting.

## Responsive behavior

The landing page is designed for desktop, tablet, and mobile. Use the existing breakpoints as the baseline.

- **Above 1050px:** full navigation and a wide hero sheet. Main content uses a centered wrapper capped at 1240px. Example cards share one row. The code editor is split 42% preview and 58% source. The FAQ uses five columns for its heading and seven for its questions.
- **1050px and below:** reduce page edges and navigation spacing. At narrower tablet widths, hide the long Saved Pack label before reducing the main navigation. Portrait tablet adjusts sticker scale and positions.
- **700px and below:** use the mobile navigation panel. The hero keeps its sticker sheet but reduces the count and size of visible stickers to protect text legibility. Main calls to action sit in one compact row. Examples, preview, and code stack. FAQ heading and featured art share a row, then the filters and questions flow below.
- **420px and below:** tighten the brand and controls. Preserve recognizable saved-pack and menu actions without horizontal page overflow.
- **Short mobile viewports:** reduce hero vertical padding, headline size, and artwork size while keeping the call to action and finish controls reachable.
- **320px:** ensure no horizontal page scrolling, collisions, hidden copy, or undersized interactive targets.

On mobile, preserve the big type and sticker-led composition. Remove secondary decoration before shrinking the main action or allowing art to obscure text.

## Content and voice

- State plainly that StickerUI provides animated and static stickers for modern interfaces.
- Use the catalog’s actual total count instead of typing a number into the page copy.
- Keep the main call to action “Open Stickerbook”. The secondary hero action leads to examples. Other direct actions are “Open Studio”, “Customize”, and “Copy code”.
- Keep headings short, concrete, and in sentence case. Use cobalt punctuation for a small accent. Do not add generic marketing claims, invented customer proof, fabricated figures, or platform promises that are not supported by the product.
- The goal tracker and release card are illustrative interface examples. Treat the screens as sample UI for showing sticker placement, not as real customer results or product analytics.
- The release example corresponds to the existing changelog entry. Update its version and text when the changelog’s featured release changes.
- Preserve real FAQ answers and the home page metadata/schema while updating appearance.

## Reuse rules for other routes

1. Reuse the palette, typography, edge alignment, control shapes, focus treatment, and motion restraint.
2. Reuse `StickerRenderer` and real catalog items for sticker art. Keep a consistent scale, drop shadow, and die-cut edge treatment within a given screen.
3. Use warm paper for reading and browsing surfaces. Use cobalt for the primary action or a purposeful sticker presentation. Use dark surfaces for code and technical content.
4. Give a route one main action and a clear hierarchy. Keep its content specific to that route rather than copying the home page headline and section structure.
5. Preserve existing behavior supplied by shared components such as navigation, theme, sticker inspection, saved pack, and footer.
6. Check desktop and mobile, including the mobile menu, dark theme, and reduced-motion state. Verify that controls remain usable and text stays readable around moving stickers.

## Current implementation notes

- Home-page appearance is scoped under `.su-*` classes in `app/landing.css`. Keep new landing styles scoped rather than changing unrelated routes through global selectors.
- The shared `Navbar` detects `/` and applies the landing header only there. Other routes retain their existing navigation presentation.
- The shared footer remains part of the page composition. Home-specific footer styling is scoped using the header/footer relationship in the landing stylesheet, so check it when changing provider markup.
- `StudioProvider` skips background prefetch of community kit detail pages while on the home route. Keep home-page prefetches limited to working destinations.
- The FAQ data is also used to produce structured data. Keep visible questions and metadata synchronized when editing FAQs.
- The home page has local font files, including the Caveat face and its SIL Open Font License notice. Do not replace the font with a remote request or remove its license.


