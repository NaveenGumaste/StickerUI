'use client';

import React, { useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  FINISH_LABELS,
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import {
  RevealMoment,
  useHydratedReducedMotion,
} from './MotionPrimitives';

interface StickerParallaxStripProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

const ROW_ONE_IDS = [
  'party-popper',
  'gold-starburst',
  'rocket-launch',
  'hot-flame',
  'camera-snap',
  'open-source-heart',
  'pixel-palette',
  'compass-dial',
];

const ROW_TWO_IDS = [
  'trophy-cup',
  'vinyl-record',
  'coffee-cup',
  'night-mode-moon',
  'bell-alert',
  'sparkle-cluster',
  'verified-seal',
  'airmail-stamp',
];

export function StickerParallaxStrip({
  stickers,
  onSelectSticker,
}: StickerParallaxStripProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useHydratedReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.45,
  });

  const rowOneX = useTransform(smoothProgress, [0, 1], [36, -150]);
  const rowTwoX = useTransform(smoothProgress, [0, 1], [-150, 36]);

  const { rowOne, rowTwo } = useMemo(() => {
    const map = new Map(stickers.map((s) => [s.id, s]));
    const pick = (ids: string[]) =>
      ids
        .map((id) => map.get(id))
        .filter((s): s is StickerDefinition => Boolean(s));
    return {
      rowOne: pick(ROW_ONE_IDS),
      rowTwo: pick(ROW_TWO_IDS),
    };
  }, [stickers]);

  const renderTile = (sticker: StickerDefinition, index: number) => {
    const cfg = { ...getDefaultConfig(sticker), size: 58 };
    const tilt = index % 2 === 0 ? -4 : 4;

    return (
      <motion.button
        key={sticker.id}
        type="button"
        onClick={() => onSelectSticker(sticker)}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        aria-label={`Customize ${sticker.name} sticker`}
        className="group relative flex min-w-[224px] sm:min-w-[244px] items-center gap-3.5 rounded-xl border border-[#E4E7EC] dark:border-neutral-800/90 bg-[#F8FAFC] dark:bg-[#141414] px-4 py-3 text-left transition-colors hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:bg-white dark:hover:bg-[#1B1B1B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] shrink-0"
      >
        <div
          style={{ transform: `rotate(${tilt}deg)` }}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#E4E7EC]/80 dark:border-neutral-800 bg-white dark:bg-[#1B1B1B] transition-transform duration-200 ease-out group-hover:scale-110 group-hover:rotate-0"
        >
          <StickerRenderer sticker={sticker} config={cfg} />
        </div>

        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-[#0F172A] dark:text-neutral-100 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors truncate">
            {sticker.name}
          </p>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-neutral-400 truncate">
            {FINISH_LABELS[sticker.defaultFinish]} · {sticker.category}
          </p>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Scrolling specimen showcase"
      className="relative overflow-x-clip border-t border-[#E4E7EC] dark:border-neutral-800/90 bg-white dark:bg-[#0C0C0C] py-12 lg:py-16 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealMoment className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-neutral-400">
            Scroll-linked specimen feed ·{' '}
            <span className="font-medium text-[#0F172A] dark:text-neutral-200 tabular-nums">
              {stickers.length} die-cut decals
            </span>{' '}
            in Matte, Glossy Vinyl &amp; Prism Foil
          </p>
          <Link
            href="/stickerbook"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Open Stickerbook</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </RevealMoment>
      </div>

      {/* Opposing Dual-Track Horizontal Scroll Parallax */}
      <div className="mt-6 space-y-3.5 mask-edge-fade-x overflow-hidden py-1">
        <motion.div
          style={{ x: prefersReduced ? 0 : rowOneX }}
          className="flex items-center gap-3.5 pl-4 sm:pl-10 will-change-transform"
        >
          {rowOne.map((sticker, idx) => renderTile(sticker, idx))}
        </motion.div>

        <motion.div
          style={{ x: prefersReduced ? 0 : rowTwoX }}
          className="flex items-center gap-3.5 pl-12 sm:pl-24 will-change-transform"
        >
          {rowTwo.map((sticker, idx) => renderTile(sticker, idx + 1))}
        </motion.div>
      </div>
    </section>
  );
}
