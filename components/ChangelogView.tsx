'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import { ParallaxSticker, RevealMoment } from './MotionPrimitives';
import { useStudio } from './StudioProvider';

interface ReleaseEntry {
  version: string;
  date: string;
  title: string;
  summary: string;
  stickerId: string;
  highlights: string[];
  featuredIds: string[];
}

const RELEASES: ReleaseEntry[] = [
  {
    version: 'v1.6',
    date: 'December 2026',
    title: '25 New Catalog Stickers & Tactile Web Audio Feedback',
    summary:
      'Expanded Stickerbook to 134 specimens with 25 brand-new animated and static die-cut stickers balanced across every category, paired with subtle procedural click-pop and peel-swish sound effects.',
    stickerId: 'octo-buddy',
    highlights: [
      'Added 15 new animated stickers including Balloon Pop, Disco Mirror Ball, Golden Ticket, Toggle Switch, Magic Wand, Megaphone Shout, Radar Ping, Health Pulse, Milestone Flag, Octo Buddy, Cozy Owl, Moka Pot, AI Chip Core, Webhook Orbit, and Lava Lamp.',
      'Added 10 new crisp static die-cuts including Champagne Toast, Paper Plane Send, Metric Bars, Red Panda, Chill Capybara, Pancake Stack, Citrus Slice, Mechanical Switch, Fountain Nib, and Camp Lantern.',
      'Tuned default Flat Vinyl, Glossy, and Prism Foil finishes per specimen with full 6-stop brand tinting and zero-dependency React, SVG, and HTML+CSS export.',
      'Added procedural Web Audio API tactile sounds across sticker interactions and Studio controls with a persistent mute toggle in the top navigation bar.',
    ],
    featuredIds: [
      'octo-buddy',
      'disco-ball',
      'ai-chip-core',
      'chill-capybara',
      'moka-pot',
      'lava-lamp',
    ],
  },
  {
    version: 'v1.5',
    date: 'December 2026',
    title: 'Static Illustrated Collection, Mascots & View-Transition Theme Toggle',
    summary:
      'Expanded Stickerbook with a full collection of static illustrated vinyl die-cut stickers, two new browsing categories, one-click Animated/Static filtering, and a View Transitions API theme toggle.',
    stickerId: 'cobalt-pup',
    highlights: [
      'Added a crisp collection of static illustrated die-cut stickers across Characters & Mascots, Food & Lifestyle, Developer & Code, Dashboard & Status, Celebration & Feedback, Editorial & Objects, and UI & Navigation.',
      'Introduced one-click All / Animated / Static filtering in Stickerbook with synced ?motion= URL parameters and streamlined Inspector controls for static artwork.',
      'Upgraded Light and Dark theme switching with the View Transitions API radial clip-path reveal.',
      'Added scroll-velocity compression physics and a luminous rising gradient reveal to the footer wordmark.',
    ],
    featuredIds: [
      'cobalt-pup',
      'fresh-strawberry',
      'matcha-cup',
      'tokyo-stamp',
    ],
  },
  {
    version: 'v1.4',
    date: 'December 2026',
    title: 'StickerUI Rebrand, Dedicated Stickerbook, FAQ & SEO Suite',
    summary:
      'Renamed the project to StickerUI, separated the full catalog onto its own /stickerbook route with instant keyword and #tag filtering, and shipped the landing FAQ along with full SEO, AEO, favicons, and per-route embed cards.',
    stickerId: 'open-source-heart',
    highlights: [
      'Rebranded the entire interface, exported React pack headers, and localStorage keys (with automatic legacy migration) to StickerUI, complete with a new geometric S monogram.',
      'Dedicated /stickerbook route with a streamlined single-row command bar (/ and ⌘K search, #tag autocomplete, Filter/Display/Sort popovers, and live URL query-param syncing).',
      'Added an accessible Frequently Asked Questions section on the home page covering MIT licensing, customization controls, and zero-dependency integration, backed by matching FAQPage JSON-LD.',
      'Upgraded landing motion with opposing dual-track scroll parallax strips, specular hover spotlights, and SSR-safe prefers-reduced-motion handling.',
      'Added complete SEO & AEO support: canonical URLs, sitemap.xml, robots.txt, /llms.txt, Schema.org JSON-LD, dedicated 1200×630 Open Graph embed cards per route, and multi-size favicons/manifest icons.',
    ],
    featuredIds: [
      'open-source-heart',
      'command-key',
      'sparkle-cluster',
      'verified-seal',
    ],
  },
  {
    version: 'v1.3',
    date: 'December 2026',
    title: 'Dark Mode, Studio Physics & Flagship Landing Pack',
    summary:
      'Expanded StickerUI into a unified showcase with persistent Light and Dark studio themes, zero-re-render 3D tilt physics, scroll-linked parallax stickers, and six new flagship specimens.',
    stickerId: 'night-mode-moon',
    highlights: [
      'Light-first adaptive Dark Mode with synced controls in the header and footer, persisted cleanly in browser storage.',
      'Six new flagship stickers: Night Mode Moon, Zero Deps Seal, 60 FPS Dial, Studio Swatch Fan, Peel & Paste, and Privacy Vault (45 total).',
      'Hardware-accelerated 3D pointer tilt on the Hero Specimen Sheet and scroll-linked parallax stickers across sections.',
      'Added the editorial About section, dedicated Changelog timeline, transparent Privacy page with local data controls, and full studio footer.',
    ],
    featuredIds: ['night-mode-moon', 'drag-peel', 'fps-dial', 'privacy-lock'],
  },
  {
    version: 'v1.2',
    date: 'November 2026',
    title: 'Studio Shading & Physical Vinyl Finishes',
    summary:
      'Re-engineered every sticker in the catalog with directional studio lighting, six-stop color derivation, two-layer die-cut vinyl borders, and selectable physical finishes.',
    stickerId: 'pixel-palette',
    highlights: [
      'Upgraded all 39 core stickers with beveled shading, specular rim lights, and crisp micro-details.',
      'Introduced three physical finishes inside the Live Customizer: Tactile Matte, Glossy Vinyl sheen, and Prism Foil.',
      'Updated React TSX, Pure SVG, and HTML + CSS compilers to embed scoped <defs> gradients and clipped finish overlays with zero ID collisions.',
    ],
    featuredIds: ['pixel-palette', 'zero-deps-seal', 'gold-starburst', 'trophy-cup'],
  },
  {
    version: 'v1.1',
    date: 'October 2026',
    title: 'Saved Pack Bundles & Production UI Showcase',
    summary:
      'Added multi-sticker collection exporting and an interactive before-and-after interface preview so teams can test how die-cut accents sit inside real dashboards.',
    stickerId: 'fresh-release',
    highlights: [
      'Introduced the Saved Pack drawer to collect customized stickers and export a single combined React module.',
      'Built the live In-Context production showcase comparing plain interfaces against tastefully accented dashboards.',
      'Added surface preview toggles (Light, Dark, and Dot Grid) inside the customizer and catalog stage.',
    ],
    featuredIds: ['fresh-release', 'trending-climb', 'live-signal', 'git-merge-ticket'],
  },
  {
    version: 'v1.0',
    date: 'September 2026',
    title: 'Initial StickerUI Launch',
    summary:
      'Launched StickerUI as a zero-dependency library of animated vector stickers engineered for personal portfolios, changelogs, and SaaS dashboards.',
    stickerId: 'shipped-stamp',
    highlights: [
      'Shipped 39 handcrafted animated stickers across Dashboard, Celebration, Developer, Navigation, and Editorial collections.',
      'Launched live customization for size, accent tint, animation speed, and reduced-motion friendly CSS keyframes.',
      'One-click copy for self-contained React TSX, Pure Animated SVG, and standalone HTML + CSS snippets.',
    ],
    featuredIds: ['shipped-stamp', 'verified-seal', 'terminal-prompt', 'coffee-cup'],
  },
];

export function ChangelogView({
  stickers,
  totalCount,
}: {
  stickers: StickerDefinition[];
  totalCount: number;
}) {
  const { selectSticker } = useStudio();

  const stickerMap = useMemo(() => {
    const map = new Map<string, StickerDefinition>();
    for (const sticker of stickers) {
      map.set(sticker.id, sticker);
    }
    return map;
  }, [stickers]);

  const parallaxAccent = stickerMap.get('zero-deps-seal') ?? stickers[0];

  return (
    <div className="relative overflow-x-clip">
      {/* Page Hero Header */}
      <section className="relative bg-transparent">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-4 text-sm font-medium">
                <Link
                  href="/"
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 text-slate-600 dark:text-neutral-400 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Home
                </Link>
                <span
                  aria-hidden="true"
                  className="text-slate-300 dark:text-neutral-700"
                >
                  ·
                </span>
                <Link
                  href="/stickerbook"
                  prefetch={true}
                  className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 transition-colors"
                >
                  Open Stickerbook
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA] mb-3">
                Release History · {RELEASES.length} Releases · {totalCount} Specimens
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 leading-[1.08]">
                StickerUI Changelog
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-neutral-400 leading-relaxed max-w-[58ch]">
                Every sticker drop, shading engine upgrade, and compiler improvement shipped to StickerUI. Click any specimen below to inspect and copy its code.
              </p>
            </div>

            {parallaxAccent && (
              <div className="hidden md:block shrink-0 pb-1">
                <ParallaxSticker
                  sticker={parallaxAccent}
                  size={84}
                  offsetY={18}
                  baseRotate={6}
                  rotateRange={6}
                  onSelect={selectSticker}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chronological Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-12 md:space-y-14">
          {RELEASES.map((release, index) => {
            const leadSticker =
              stickerMap.get(release.stickerId) ?? stickers[0];
            const featuredStickers = release.featuredIds
              .map((id) => stickerMap.get(id))
              .filter((s): s is StickerDefinition => Boolean(s));

            return (
              <RevealMoment key={release.version} delay={index * 0.05}>
                <article className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pb-12 md:pb-14 border-b border-slate-200/80 dark:border-neutral-800/80 last:border-b-0 last:pb-0">
                  {/* Left Rail: Version & Date */}
                  <div className="md:col-span-3 md:pt-1">
                    <div className="flex md:flex-col items-baseline gap-3 md:gap-1.5">
                      <span className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 tabular-nums">
                        {release.version}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500">
                        {release.date}
                      </span>
                    </div>
                  </div>

                  {/* Right Content Card with Popped-Out Lead Sticker */}
                  <div className="md:col-span-9">
                    <div className="relative rounded-2xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-sm shadow-slate-900/[0.03] dark:shadow-black/40">
                      {/* Popped-out clickable release badge */}
                      {leadSticker && (
                        <motion.button
                          type="button"
                          onClick={() => selectSticker(leadSticker)}
                          title={`Click to customize ${leadSticker.name}`}
                          aria-label={`Customize ${leadSticker.name} sticker`}
                          whileHover={{ scale: 1.12, rotate: 10 }}
                          whileTap={{ scale: 0.94 }}
                          style={{ rotate: 6 }}
                          className="hidden sm:flex absolute -top-7 -right-5 z-10 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
                        >
                          <StickerRenderer
                            sticker={leadSticker}
                            config={{ ...getDefaultConfig(leadSticker), size: 70 }}
                          />
                        </motion.button>
                      )}

                      <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 sm:pr-16">
                        {release.title}
                      </h2>

                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-neutral-400 leading-relaxed max-w-[64ch]">
                        {release.summary}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {release.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-slate-700 dark:text-neutral-300 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive Specimen Strip */}
                      {featuredStickers.length > 0 && (
                        <div className="mt-7 pt-5 border-t border-slate-100 dark:border-neutral-800/90">
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500 mb-3">
                            Featured in {release.version} · Click to inspect
                          </p>
                          <div className="flex flex-wrap items-center gap-3">
                            {featuredStickers.map((sticker) => (
                              <motion.button
                                key={sticker.id}
                                type="button"
                                onClick={() => selectSticker(sticker)}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-neutral-800 bg-slate-50/70 dark:bg-[#1B1B1B] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/60 hover:bg-white dark:hover:bg-[#232323] px-3 py-2 text-left transition-colors cursor-pointer"
                              >
                                <StickerRenderer
                                  sticker={sticker}
                                  config={{
                                    ...getDefaultConfig(sticker),
                                    size: 30,
                                  }}
                                />
                                <span className="text-xs font-medium text-slate-800 dark:text-neutral-200 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                                  {sticker.name}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 dark:text-neutral-500 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors" />
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </RevealMoment>
            );
          })}
        </div>
      </section>
    </div>
  );
}
