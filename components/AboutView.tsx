'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Coffee,
  Github,
  Globe,
  Twitter,
} from 'lucide-react';
import creatorNaveen from '@/src/assets/images/creator-naveen.webp';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import {
  ParallaxSticker,
  PointerSpotlightCard,
  RevealMoment,
  useHydratedReducedMotion,
} from './MotionPrimitives';
import { useStudio } from './StudioProvider';

const WORKFLOW_STEPS = [
  {
    index: '01.',
    title: 'Pick a sticker',
    body: 'Browse animated and static die-cut specimens across status, celebration, developer, navigation, editorial, mascot, and lifestyle collections.',
  },
  {
    index: '02.',
    title: 'Tune finish & motion',
    body: 'Customize size, accent hex color, Flat Vinyl, Glossy, or Prism Foil finish, Peel hover physics, and playback speed live.',
  },
  {
    index: '03.',
    title: 'Copy & ship anywhere',
    body: 'Export clean, self-contained React TSX, Pure SVG, or HTML + CSS—or assemble a Saved Pack persisted locally in your browser.',
  },
] as const;

const SOCIAL_LINKS = [
  {
    label: 'X / Twitter',
    handle: '@Z0D404',
    caption: 'Thoughts and updates',
    href: 'https://x.com/Z0D404',
    Icon: Twitter,
  },
  {
    label: 'GitHub',
    handle: '@NaveenGumaste',
    caption: 'Code and repositories',
    href: 'https://github.com/NaveenGumaste',
    Icon: Github,
  },
  {
    label: 'Peerlist',
    handle: 'naveengumaste',
    caption: 'Work and network',
    href: 'https://peerlist.io/naveengumaste',
    Icon: Briefcase,
  },
  {
    label: 'Website',
    handle: 'naveengumaste.me',
    caption: 'Personal portfolio',
    href: 'https://naveengumaste.me/',
    Icon: Globe,
  },
] as const;

const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/zod404';

export function AboutView() {
  const { selectSticker } = useStudio();
  const prefersReduced = useHydratedReducedMotion();

  const stickerMap = useMemo(() => {
    const map = new Map<string, StickerDefinition>();
    for (const sticker of STICKER_CATALOG) {
      map.set(sticker.id, sticker);
    }
    return map;
  }, []);

  const craftedSticker =
    stickerMap.get('handcrafted-badge') ?? STICKER_CATALOG[0];
  const paletteSticker = stickerMap.get('pixel-palette');
  const zeroDepsSticker = stickerMap.get('zero-deps-seal');
  const fpsDialSticker = stickerMap.get('fps-dial');
  const openSourceSticker = stickerMap.get('open-source-heart');

  const principles = [
    {
      index: '01.',
      title: 'Three Physical Finishes',
      body: 'Switch seamlessly between crisp Flat Vinyl, Glossy sheen, and Prism Foil overlays with six-stop accent color derivation.',
      sticker: paletteSticker,
      baseRotate: -6,
    },
    {
      index: '02.',
      title: 'Zero Runtime Dependencies',
      body: 'Every exported snippet is plain inline SVG and scoped CSS keyframes—no npm packages, external stylesheets, or runtime bloat.',
      sticker: zeroDepsSticker,
      baseRotate: 6,
    },
    {
      index: '03.',
      title: '60 FPS & Accessible',
      body: 'GPU-composited transform and opacity motion with built-in prefers-reduced-motion rules and collision-free SVG IDs.',
      sticker: fpsDialSticker,
      baseRotate: -4,
    },
  ];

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
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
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
                About StickerUI · Animated &amp; Static · MIT License
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 leading-[1.08] text-balance">
                Small details that make interfaces stand out.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-neutral-400 leading-relaxed max-w-[60ch]">
                StickerUI is a zero-dependency library of animated and static die-cut vector stickers built for dashboards, changelogs, and personal sites—designed to look tactile and paste cleanly into any codebase.
              </p>
            </div>

            {craftedSticker && (
              <div className="hidden md:block shrink-0 pb-1">
                <ParallaxSticker
                  sticker={craftedSticker}
                  size={88}
                  offsetY={18}
                  baseRotate={-6}
                  rotateRange={6}
                  onSelect={selectSticker}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-20">
        {/* Core Craft Pillars */}
        <section aria-labelledby="about-principles-heading">
          <RevealMoment>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-neutral-500 mb-2">
              Why StickerUI
            </p>
            <h2
              id="about-principles-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 text-balance"
            >
              Go beyond flat icons without adding bloat.
            </h2>
          </RevealMoment>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((item, idx) => (
              <RevealMoment key={item.title} delay={0.06 * idx}>
                <div className="relative h-full">
                  {item.sticker && (
                    <motion.button
                      type="button"
                      onClick={() => selectSticker(item.sticker!)}
                      title={`Click to customize ${item.sticker.name}`}
                      aria-label={`Customize ${item.sticker.name} sticker`}
                      initial={false}
                      animate={{ rotate: item.baseRotate }}
                      whileHover={
                        prefersReduced
                          ? undefined
                          : {
                              scale: 1.14,
                              y: -5,
                              rotate:
                                item.baseRotate > 0
                                  ? item.baseRotate + 6
                                  : item.baseRotate - 6,
                            }
                      }
                      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 20,
                      }}
                      className="absolute -top-7 right-5 z-20 cursor-pointer rounded-full drop-shadow-[0_10px_18px_rgba(15,23,42,0.14)] dark:drop-shadow-[0_12px_22px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <StickerRenderer
                        sticker={item.sticker}
                        config={{ ...getDefaultConfig(item.sticker), size: 62 }}
                      />
                    </motion.button>
                  )}

                  <PointerSpotlightCard className="h-full rounded-2xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#121212] transition-colors">
                    <div className="p-6 pt-8">
                      <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                        {item.index}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white pr-12">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
                        {item.body}
                      </p>
                    </div>
                  </PointerSpotlightCard>
                </div>
              </RevealMoment>
            ))}
          </div>
        </section>

        {/* How It Works — Clean Editorial Row */}
        <section
          aria-labelledby="about-workflow-heading"
          className="pt-12 border-t border-slate-200/80 dark:border-neutral-800/90"
        >
          <RevealMoment className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-neutral-500 mb-2">
                How It Works
              </p>
              <h2
                id="about-workflow-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50"
              >
                From browser to production in seconds.
              </h2>
            </div>

            <div className="flex items-center gap-4 text-sm font-medium shrink-0">
              <Link
                href="/changelog"
                prefetch={true}
                className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Changelog</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy"
                prefetch={true}
                className="text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </Link>
            </div>
          </RevealMoment>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW_STEPS.map((step, idx) => (
              <RevealMoment key={step.index} delay={idx * 0.05}>
                <div className="pt-5 border-t border-slate-200/90 dark:border-neutral-800">
                  <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                    {step.index}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-neutral-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
                    {step.body}
                  </p>
                </div>
              </RevealMoment>
            ))}
          </div>
        </section>

        {/* About Me — Creator & Maintainer Card */}
        <section
          id="about-me"
          aria-labelledby="about-me-heading"
          className="pt-12 border-t border-slate-200/80 dark:border-neutral-800/90"
        >
          <RevealMoment>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2
                id="about-me-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50"
              >
                About Me
              </h2>

              {openSourceSticker && (
                <motion.button
                  type="button"
                  onClick={() => selectSticker(openSourceSticker)}
                  title={`Inspect ${openSourceSticker.name} sticker`}
                  aria-label={`Inspect ${openSourceSticker.name} sticker`}
                  whileHover={
                    prefersReduced ? undefined : { scale: 1.1, rotate: -6 }
                  }
                  whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                  className="hidden sm:inline-flex cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <StickerRenderer
                    sticker={openSourceSticker}
                    config={{ ...getDefaultConfig(openSourceSticker), size: 46 }}
                  />
                </motion.button>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-sm shadow-slate-900/[0.03] dark:shadow-black/40">
              {/* Top Row: Portrait + Bio + Support Box */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                {/* Identity & Bio */}
                <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6 flex-1 min-w-0">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200/90 dark:border-neutral-800 bg-slate-100 dark:bg-[#1B1B1B]">
                    <Image
                      src={creatorNaveen}
                      alt="Naveen Gumaste, creator and maintainer of StickerUI"
                      width={96}
                      height={96}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Naveen Gumaste
                      </h3>
                      <span className="font-mono text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        @zod404
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-neutral-400">
                      Creator &amp; maintainer · Bengaluru, India
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-neutral-300 max-w-[52ch]">
                      I&apos;m a DevOps engineer and web developer. I built
                      StickerUI to make adding crisp, animated die-cut stickers
                      to modern web interfaces effortless to customize and
                      share.
                    </p>
                  </div>
                </div>

                {/* Right-Aligned Support Box */}
                <div className="w-full lg:w-[276px] shrink-0 rounded-xl border border-[#BFDBFE] dark:border-[#1E3A8A]/80 bg-[#EFF6FF]/75 dark:bg-[#0F1E3A]/65 p-5">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Support StickerUI
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
                    Help me keep building and maintaining StickerUI.
                  </p>
                  <a
                    href={BUY_ME_A_COFFEE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-[#93C5FD] dark:text-[#0B1120] dark:hover:bg-[#BFDBFE] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#93C5FD] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
                  >
                    <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Buy me a coffee</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Hairline Divider */}
              <div
                aria-hidden="true"
                className="my-7 h-px w-full bg-slate-200/80 dark:bg-neutral-800/90"
              />

              {/* Bottom Row: Find Me Online */}
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA] mb-4">
                  Find me online
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {SOCIAL_LINKS.map(({ label, handle, caption, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-slate-200/90 dark:border-neutral-800 bg-slate-50/75 dark:bg-[#171717] p-4 transition-all hover:border-[#2563EB]/50 dark:hover:border-[#60A5FA]/50 hover:bg-white dark:hover:bg-[#1D1D1D] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#60A5FA]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 dark:border-neutral-700/80 bg-white dark:bg-[#222222] text-[#2563EB] dark:text-[#60A5FA] transition-colors group-hover:border-[#2563EB]/40 dark:group-hover:border-[#60A5FA]/40">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/80 dark:border-neutral-800 text-slate-400 dark:text-neutral-500 transition-colors group-hover:border-[#2563EB]/40 dark:group-hover:border-[#60A5FA]/40 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]">
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#60A5FA]">
                          {label}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                          {handle}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">
                          {caption}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </RevealMoment>
        </section>
      </div>
    </div>
  );
}
