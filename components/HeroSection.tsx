'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import {
  PointerTiltStage,
  useHydratedReducedMotion,
} from './MotionPrimitives';

interface HeroSectionProps {
  totalCount: number;
  featuredStickers: StickerDefinition[];
  allStickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

type SheetSurface = 'paper' | 'dark' | 'grid';

const ROTATIONS = [-4, 3, -2, 4, -3, 2];

export function HeroSection({
  totalCount,
  featuredStickers,
  allStickers,
  onSelectSticker,
}: HeroSectionProps) {
  const [surface, setSurface] = useState<SheetSurface>('grid');
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useHydratedReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle background grid & specimen parallax on scroll
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const dragPeel = allStickers.find((s) => s.id === 'drag-peel');
  const nightMoon = allStickers.find((s) => s.id === 'night-mode-moon');
  const partyPopper = allStickers.find((s) => s.id === 'party-popper');
  const fpsDial = allStickers.find((s) => s.id === 'fps-dial');

  const sheetClass =
    surface === 'dark'
      ? 'bg-[#121212] border-neutral-800 text-white'
      : surface === 'grid'
        ? 'bg-architectural-grid-adaptive border-[#E4E7EC] dark:border-neutral-800 text-[#0F172A] dark:text-neutral-100'
        : 'bg-white dark:bg-[#121212] border-[#E4E7EC] dark:border-neutral-800 text-[#0F172A] dark:text-neutral-100';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#F8F9FA] dark:bg-[#090909] transition-colors"
    >
      {/* Subtle Linear / Supermemory radial studio beam + parallax grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReduced ? 0 : backdropY }}
        className="pointer-events-none absolute inset-0 bg-hero-grid-mask opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_62%_50%_at_50%_-5%,rgba(37,99,235,0.065),transparent_72%)] dark:bg-[radial-gradient(ellipse_62%_50%_at_50%_-5%,rgba(96,165,250,0.09),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Strictly 4 crisp elements with staggered entrance moments */}
          <div className="lg:col-span-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] mb-4"
            >
              Vector Sticker Foundry · {totalCount} Animated Specimens
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.44,
                delay: 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.06] text-balance sm:text-5xl lg:text-[3.5rem]"
            >
              Animated die-cut stickers built for real interfaces.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.44,
                delay: 0.11,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#475569] dark:text-neutral-400 sm:text-lg"
            >
              Copy lightweight React, SVG, and CSS stickers to bring tactile
              personality to minimal dashboards and personal sites.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.44,
                delay: 0.17,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/stickerbook"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909]"
              >
                <span>Open Stickerbook</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#in-context"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-5 py-3 text-sm font-semibold text-[#0F172A] dark:text-neutral-100 hover:border-[#94A3B8] dark:hover:border-neutral-700 hover:bg-[#F8FAFC] dark:hover:bg-[#1E1E1E] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909]"
              >
                <span>Preview in Context</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#475569] dark:text-neutral-400"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Mouse-Reactive 3D Specimen Sheet + 4 Popped-Out Depth Stickers */}
          <motion.div
            style={{ y: prefersReduced ? 0 : stageY }}
            className="lg:col-span-6 lg:px-3"
          >
            <motion.div
              initial={
                prefersReduced ? false : { opacity: 0, y: 22, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.52,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
            <PointerTiltStage
              floatingTopLeft={
                dragPeel
                  ? { sticker: dragPeel, onSelect: onSelectSticker }
                  : undefined
              }
              floatingTopRight={
                nightMoon
                  ? { sticker: nightMoon, onSelect: onSelectSticker }
                  : undefined
              }
              floatingBottomLeft={
                partyPopper
                  ? { sticker: partyPopper, onSelect: onSelectSticker }
                  : undefined
              }
              floatingBottomRight={
                fpsDial
                  ? { sticker: fpsDial, onSelect: onSelectSticker }
                  : undefined
              }
            >
              <div
                className={`relative rounded-2xl border p-5 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.72)] transition-colors duration-200 ${sheetClass}`}
              >
                {/* Specular 1px top highlight line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-black/15 dark:via-white/20 to-transparent"
                />

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        surface === 'dark'
                          ? 'text-neutral-100'
                          : 'text-[#0F172A] dark:text-neutral-100'
                      }`}
                    >
                      Interactive Specimen Sheet
                    </p>
                    <p
                      className={`text-xs tabular-nums ${
                        surface === 'dark'
                          ? 'text-neutral-400'
                          : 'text-[#64748B] dark:text-neutral-400'
                      }`}
                    >
                      6 of {totalCount} specimens · Tilt to inspect · Click to
                      copy
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Specimen sheet surface"
                    className={`inline-flex items-center gap-0.5 rounded-lg p-1 ${
                      surface === 'dark'
                        ? 'bg-[#0A0A0A] border border-neutral-800'
                        : 'bg-[#F1F5F9] dark:bg-[#0D0D0D] border border-[#E2E8F0] dark:border-neutral-800'
                    }`}
                  >
                    {(
                      [
                        { id: 'grid', label: 'Grid' },
                        { id: 'paper', label: 'Paper' },
                        { id: 'dark', label: 'Dark' },
                      ] as const
                    ).map((item) => {
                      const active = surface === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSurface(item.id)}
                          className={`relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? surface === 'dark'
                                ? 'text-neutral-950'
                                : 'text-[#0F172A] dark:text-white'
                              : surface === 'dark'
                                ? 'text-neutral-400 hover:text-neutral-200'
                                : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-surface-pill"
                              transition={{
                                type: 'spring',
                                stiffness: 420,
                                damping: 32,
                              }}
                              className={`absolute inset-0 rounded-md shadow-2xs ${
                                surface === 'dark'
                                  ? 'bg-white'
                                  : 'bg-white dark:bg-[#242424]'
                              }`}
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {featuredStickers.slice(0, 6).map((sticker, index) => {
                    const defaultCfg = {
                      ...getDefaultConfig(sticker),
                      size: 88,
                    };
                    const baseRotation = ROTATIONS[index % ROTATIONS.length];

                    return (
                      <motion.button
                        key={sticker.id}
                        type="button"
                        onClick={() => onSelectSticker(sticker)}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.32,
                          delay: 0.14 + index * 0.045,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{
                          scale: 1.09,
                          rotate:
                            baseRotation > 0
                              ? baseRotation + 4
                              : baseRotation - 4,
                          y: -5,
                        }}
                        whileTap={{ scale: 0.96 }}
                        style={{ rotate: baseRotation }}
                        className={`group flex flex-col items-center justify-center rounded-xl p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] ${
                          surface === 'dark'
                            ? 'bg-[#1B1B1B] border border-neutral-800/80 hover:bg-[#222222] hover:border-neutral-700'
                            : 'hover:bg-[#0F172A]/[0.035] dark:bg-[#1B1B1B]/90 dark:border dark:border-neutral-800/80 dark:hover:bg-[#222222] dark:hover:border-neutral-700'
                        }`}
                      >
                        <StickerRenderer sticker={sticker} config={defaultCfg} />
                        <span
                          className={`mt-2.5 text-xs font-medium transition-colors ${
                            surface === 'dark'
                              ? 'text-neutral-300 group-hover:text-white'
                              : 'text-[#475569] dark:text-neutral-300 group-hover:text-[#0F172A] dark:group-hover:text-white'
                          }`}
                        >
                          {sticker.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </PointerTiltStage>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
