'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { StickerDefinition } from '@/lib/stickers/types';
import { useHydratedReducedMotion } from './MotionPrimitives';
import { HeroSceneBackdrop } from './HeroSceneBackdrop';
import { useStudio } from './StudioProvider';

interface HeroSectionProps {
  totalCount: number;
  allStickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function HeroSection({
  totalCount,
  allStickers,
  onSelectSticker,
}: HeroSectionProps) {
  const { theme } = useStudio();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useHydratedReducedMotion();

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative -mt-16 flex min-h-[620px] sm:min-h-[700px] lg:min-h-[780px] max-h-[860px] flex-col items-center justify-start overflow-x-clip bg-[#F8F9FA] dark:bg-[#090909] transition-colors"
    >
      {/* Full-bleed bright-day / starry-night scenery populated with interactive StickerUI stickers */}
      <HeroSceneBackdrop
        theme={theme}
        stickers={allStickers}
        onSelectSticker={onSelectSticker}
        sectionRef={sectionRef}
      />

      {/* Clean, minimal centered typography floating in the open sky */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-32 text-center sm:px-6 sm:pt-36 lg:pt-40">
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl font-bold tracking-tight text-white leading-[1.04] text-balance drop-shadow-[0_2px_18px_rgba(10,48,104,0.34)] dark:drop-shadow-[0_2px_22px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl"
        >
          Tactile stickers for modern UI.
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-4 max-w-[40ch] text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_12px_rgba(10,48,104,0.38)] dark:text-neutral-200 dark:drop-shadow-[0_1px_14px_rgba(0,0,0,0.65)] sm:text-lg"
        >
          {totalCount} vector stickers for React, SVG, and CSS. Zero dependencies.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.14,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/stickerbook"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-[0_10px_28px_rgba(10,48,104,0.22)] hover:bg-[#F8FAFC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D74D2]"
          >
            <span>Open Stickerbook</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href="#in-context"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/40 bg-[#0F172A]/22 backdrop-blur-md px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F172A]/34 hover:border-white/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>See Examples</span>
            <ArrowDown className="h-4 w-4 text-white/90" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
