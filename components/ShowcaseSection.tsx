'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Eye, EyeOff } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { playClickPop, playRemovePoof } from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';
import {
  ParallaxLayer,
  ParallaxSticker,
  PointerSpotlightCard,
  RevealMoment,
} from './MotionPrimitives';

interface ShowcaseSectionProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

const STICKER_POP = {
  initial: { opacity: 0, scale: 0.68, rotate: -10 },
  animate: { opacity: 1, scale: 1, rotate: 0 },
  exit: { opacity: 0, scale: 0.72, rotate: 8 },
  transition: { type: 'spring' as const, stiffness: 380, damping: 22 },
};

export function ShowcaseSection({
  stickers,
  onSelectSticker,
}: ShowcaseSectionProps) {
  const [showStickers, setShowStickers] = useState(true);

  const byId = (id: string) => stickers.find((s) => s.id === id);

  const verified = byId('verified-seal');
  const trending = byId('trending-climb');
  const liveSignal = byId('live-signal');
  const shipped = byId('shipped-stamp');
  const coffee = byId('coffee-cup');
  const fresh = byId('fresh-release');
  const sparkle = byId('sparkle-cluster');
  const hotFlame = byId('hot-flame');

  return (
    <section
      id="in-context"
      className="relative overflow-x-clip bg-transparent py-16 lg:py-24 transition-colors"
    >
      {/* Whisper-soft feathered radial atmosphere centered behind the bento showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_50%,rgba(37,99,235,0.035),transparent_72%)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_50%,rgba(59,130,246,0.045),transparent_72%)]"
      />
      {/* Opposing floating scroll-parallax studio decals on wide viewports */}
      {sparkle && (
        <ParallaxSticker
          sticker={sparkle}
          size={66}
          offsetY={38}
          baseRotate={12}
          rotateRange={12}
          onSelect={onSelectSticker}
          className="hidden xl:block absolute right-8 top-14 z-10"
        />
      )}
      {hotFlame && (
        <ParallaxSticker
          sticker={hotFlame}
          size={60}
          offsetY={-32}
          baseRotate={-10}
          rotateRange={10}
          onSelect={onSelectSticker}
          className="hidden xl:block absolute left-8 bottom-16 z-10"
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealMoment className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              In Context
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl text-balance">
              Built for real UI.
            </h2>
            <p className="mt-2 text-base text-[#475569] dark:text-neutral-400">
              Toggle stickers on or off. Click one to copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <Link
              href="/studio"
              prefetch={true}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] dark:bg-white px-4 py-2.5 text-sm font-medium text-white dark:text-neutral-950 shadow-2xs hover:bg-[#262626] dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <span>Open in Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() =>
                setShowStickers((prev) => {
                  const next = !prev;
                  if (next) {
                    playClickPop(0.85);
                  } else {
                    playRemovePoof();
                  }
                  return next;
                })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 shadow-2xs hover:bg-[#F1F5F9] dark:hover:bg-[#1E1E1E] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showStickers ? (
                <>
                  <EyeOff
                    className="h-4 w-4 text-[#475569] dark:text-neutral-400"
                    aria-hidden="true"
                  />
                  <span>Hide Stickers</span>
                </>
              ) : (
                <>
                  <Eye
                    className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>Show Stickers</span>
                </>
              )}
            </button>
          </div>
        </RevealMoment>

        {/* Asymmetric 12-col Bento Pair with subtle opposing scroll depth + pointer spotlight */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Card 1: Professional SaaS Dashboard Panel */}
          <ParallaxLayer offsetY={-14} className="lg:col-span-7 flex">
            <RevealMoment delay={0.05} className="w-full">
              <PointerSpotlightCard
                spotlightTone="dark-surface"
                className="h-full rounded-2xl border border-neutral-800 bg-[#111111] dark:bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.16)] dark:shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
              >
                <div className="h-full flex flex-col justify-between p-6 sm:p-8 text-neutral-100">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-neutral-400">
                        Dashboard · Billing
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                        Q4 Billing
                      </h3>
                    </div>

                    <div className="h-[68px] flex items-center">
                      <AnimatePresence mode="popLayout">
                        {showStickers && liveSignal && (
                          <motion.button
                            key="live-signal"
                            type="button"
                            onClick={() => onSelectSticker(liveSignal)}
                            title="Inspect Live Signal sticker"
                            {...STICKER_POP}
                            whileHover={{ scale: 1.1, rotate: -4 }}
                            whileTap={{ scale: 0.94 }}
                            className="-mt-1 cursor-pointer"
                          >
                            <StickerRenderer
                              sticker={liveSignal}
                              instanceId="showcase-live-signal"
                              config={{
                                ...getDefaultConfig(liveSignal),
                                size: 68,
                              }}
                            />
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-neutral-800 pt-6">
                    <div>
                      <p className="text-xs text-neutral-400">
                        Monthly Recurring
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                        $148,920
                      </p>
                      <p className="mt-1 text-xs text-emerald-400 tabular-nums">
                        +18.4% vs last 30d
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">
                        API Availability
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                        99.98%
                      </p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Zero incidents
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">
                        Median Latency
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                        34 ms
                      </p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Global edge
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-5">
                    <div className="flex items-center gap-3">
                      <AnimatePresence mode="popLayout">
                        {showStickers && verified && (
                          <motion.button
                            key="verified-seal"
                            type="button"
                            onClick={() => onSelectSticker(verified)}
                            title="Inspect Verified Seal sticker"
                            {...STICKER_POP}
                            whileHover={{ scale: 1.1, rotate: 6 }}
                            whileTap={{ scale: 0.94 }}
                            className="cursor-pointer shrink-0"
                          >
                            <StickerRenderer
                              sticker={verified}
                              instanceId="showcase-verified"
                              config={{
                                ...getDefaultConfig(verified),
                                size: 54,
                              }}
                            />
                          </motion.button>
                        )}
                      </AnimatePresence>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          SOC 2 Type II Audited
                        </p>
                        <p className="text-xs text-neutral-400">
                          Payouts active across 42 regions
                        </p>
                      </div>
                    </div>

                    <AnimatePresence mode="popLayout">
                      {showStickers && trending && (
                        <motion.button
                          key="trending-climb"
                          type="button"
                          onClick={() => onSelectSticker(trending)}
                          title="Inspect Trending Climb sticker"
                          {...STICKER_POP}
                          whileHover={{ scale: 1.1, rotate: -6 }}
                          whileTap={{ scale: 0.94 }}
                          className="cursor-pointer shrink-0"
                        >
                          <StickerRenderer
                            sticker={trending}
                            instanceId="showcase-trending"
                            config={{
                              ...getDefaultConfig(trending),
                              size: 60,
                            }}
                          />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </PointerSpotlightCard>
            </RevealMoment>
          </ParallaxLayer>

          {/* Card 2: Personal Project & Maker Launch Card */}
          <ParallaxLayer offsetY={16} className="lg:col-span-5 flex">
            <RevealMoment delay={0.12} className="w-full">
              <PointerSpotlightCard className="h-full rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#1B1B1B] shadow-[0_14px_34px_rgba(15,23,42,0.06)] dark:shadow-[0_22px_50px_rgba(0,0,0,0.65)] transition-colors">
                <div className="h-full flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                        Personal Site · Release Note
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        Miroslav&apos;s Design Notebook
                      </h3>
                    </div>

                    <div className="h-[64px] flex items-center">
                      <AnimatePresence mode="popLayout">
                        {showStickers && fresh && (
                          <motion.button
                            key="fresh-release"
                            type="button"
                            onClick={() => onSelectSticker(fresh)}
                            title="Inspect Fresh Release sticker"
                            initial={{ opacity: 0, scale: 0.65, rotate: -6 }}
                            animate={{ opacity: 1, scale: 1, rotate: 6 }}
                            exit={{ opacity: 0, scale: 0.7, rotate: 16 }}
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 22,
                            }}
                            whileHover={{ scale: 1.12, rotate: 10 }}
                            whileTap={{ scale: 0.94 }}
                            className="-mt-2 -mr-1 cursor-pointer"
                          >
                            <StickerRenderer
                              sticker={fresh}
                              instanceId="showcase-fresh"
                              config={{
                                ...getDefaultConfig(fresh),
                                size: 64,
                              }}
                            />
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
                    Published an open-source type scale tool and three CSS
                    essays. Zero dependencies.
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F1F5F9] dark:border-neutral-800 pt-5">
                    <div className="flex items-center gap-3">
                      <AnimatePresence mode="popLayout">
                        {showStickers && coffee && (
                          <motion.button
                            key="coffee-cup"
                            type="button"
                            onClick={() => onSelectSticker(coffee)}
                            title="Inspect Studio Coffee sticker"
                            {...STICKER_POP}
                            whileHover={{ scale: 1.1, rotate: -6 }}
                            whileTap={{ scale: 0.94 }}
                            className="cursor-pointer shrink-0"
                          >
                            <StickerRenderer
                              sticker={coffee}
                              instanceId="showcase-coffee"
                              config={{
                                ...getDefaultConfig(coffee),
                                size: 58,
                              }}
                            />
                          </motion.button>
                        )}
                      </AnimatePresence>
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                          Edition 14 · December
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-neutral-400">
                          Open source · MIT License
                        </p>
                      </div>
                    </div>

                    <AnimatePresence mode="popLayout">
                      {showStickers && shipped && (
                        <motion.button
                          key="shipped-stamp"
                          type="button"
                          onClick={() => onSelectSticker(shipped)}
                          title="Inspect Shipped Stamp sticker"
                          {...STICKER_POP}
                          whileHover={{ scale: 1.1, rotate: 6 }}
                          whileTap={{ scale: 0.94 }}
                          className="cursor-pointer shrink-0"
                        >
                          <StickerRenderer
                            sticker={shipped}
                            instanceId="showcase-shipped"
                            config={{
                              ...getDefaultConfig(shipped),
                              size: 70,
                            }}
                          />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </PointerSpotlightCard>
            </RevealMoment>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
