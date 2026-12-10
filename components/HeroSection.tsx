'use client';

import React, { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import {
  FINISH_LABELS,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import { playFinishTick, playResetCascade } from '@/lib/sound-effects';
import { useHydratedReducedMotion } from './MotionPrimitives';
import { HeroSceneBackdrop } from './HeroSceneBackdrop';

interface HeroSectionProps {
  allStickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

const FINISH_OPTIONS: readonly StickerFinish[] = ['flat', 'glossy', 'foil'];

export function HeroSection({
  allStickers,
  onSelectSticker,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useHydratedReducedMotion();
  const [activeFinish, setActiveFinish] = useState<StickerFinish>('flat');
  const [hasMovedStickers, setHasMovedStickers] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  const handleStickerMoved = useCallback(() => {
    setHasMovedStickers(true);
  }, []);

  const handleResetLayout = useCallback(() => {
    playResetCascade();
    setResetVersion((prev) => prev + 1);
    setHasMovedStickers(false);
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative -mt-16 flex min-h-[700px] sm:min-h-[760px] lg:min-h-[820px] flex-col items-center overflow-x-clip bg-[#F8F9FA] dark:bg-[#090909] transition-colors"
    >
      {/* Full-height sunlit alpine panorama with all 11 draggable & clickable stickers */}
      <HeroSceneBackdrop
        stickers={allStickers}
        activeFinish={activeFinish}
        resetVersion={resetVersion}
        sectionRef={sectionRef}
        onSelectSticker={onSelectSticker}
        onStickerMoved={handleStickerMoved}
      />

      {/* Open-sky inverted-pyramid centerpiece pushed into the optical center of the panorama */}
      <div className="pointer-events-none relative z-40 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-36 pb-52 text-center sm:px-6 sm:pt-42 sm:pb-60 lg:pt-44 lg:pb-64">
        {/* Frosted announcement banner unified with the finish switcher below */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto mb-5 max-w-full"
        >
          <Link
            href="/changelog"
            prefetch={true}
            className="group inline-flex max-w-full items-center gap-2 rounded-xl border border-white/28 bg-black/22 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white/95 backdrop-blur-md shadow-[0_8px_24px_rgba(10,48,104,0.18)] hover:bg-black/32 hover:border-white/45 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="font-semibold text-white shrink-0">New</span>
            <span aria-hidden="true" className="text-white/55 shrink-0">
              ·
            </span>
            <span className="truncate">
              25 new animated &amp; static stickers now in Stickerbook
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl font-bold tracking-tight text-white leading-[1.04] text-balance drop-shadow-[0_2px_18px_rgba(10,48,104,0.34)] dark:drop-shadow-[0_2px_22px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl"
        >
          Stickers for modern UI.
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-4 max-w-[44ch] text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_12px_rgba(10,48,104,0.38)] dark:text-neutral-200 dark:drop-shadow-[0_1px_14px_rgba(0,0,0,0.65)] sm:text-lg"
        >
          Crisp animated and static die-cut stickers, built to copy for React,
          SVG, and CSS.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/stickerbook"
            prefetch={true}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-[0_10px_28px_rgba(10,48,104,0.22)] hover:bg-[#F8FAFC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D74D2]"
          >
            <span>Open Stickerbook</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href="#in-context"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/40 bg-black/22 backdrop-blur-md px-5 py-3 text-sm font-semibold text-white hover:bg-black/34 hover:border-white/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>See Examples</span>
            <ArrowDown className="h-4 w-4 text-white/90" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Subtle frosted vinyl finish switcher + conditional Reset */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          <div
            role="group"
            aria-label="Preview vinyl sticker finish"
            className="inline-flex items-center gap-0.5 rounded-xl border border-white/25 bg-black/22 p-1 backdrop-blur-md shadow-[0_8px_24px_rgba(10,48,104,0.18)]"
          >
            {FINISH_OPTIONS.map((finish) => {
              const isActive = activeFinish === finish;
              return (
                <button
                  key={finish}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    if (!isActive) {
                      playFinishTick(finish);
                    }
                    setActiveFinish(finish);
                  }}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'text-[#0F172A]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReduced ? undefined : 'hero-alpine-finish'
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{FINISH_LABELS[finish]}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {hasMovedStickers && (
              <motion.button
                key="reset-alpine-stickers"
                type="button"
                onClick={handleResetLayout}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-xl border border-white/25 bg-black/22 px-3 text-xs font-medium text-white backdrop-blur-md hover:bg-black/36 hover:border-white/45 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
