'use client';

import React, { useMemo, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  FINISH_LABELS,
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { useInViewport } from '@/lib/viewport-observer';
import { StickerRenderer } from './StickerRenderer';
import { RevealMoment } from './MotionPrimitives';

interface StickerParallaxStripProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

const ROW_ONE_IDS = [
  'octo-buddy',
  'party-popper',
  'cobalt-pup',
  'disco-ball',
  'rocket-launch',
  'fresh-strawberry',
  'moka-pot',
  'tokyo-stamp',
];

const ROW_TWO_IDS = [
  'ai-chip-core',
  'trophy-cup',
  'chill-capybara',
  'coffee-cup',
  'lava-lamp',
  'night-mode-moon',
  'verified-seal',
  'saturn-rings',
];

export function StickerParallaxStrip({
  stickers,
  onSelectSticker,
}: StickerParallaxStripProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, {
    rootMargin: '160px 0px',
    initialInView: true,
  });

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

  const renderTile = (
    sticker: StickerDefinition,
    index: number,
    rowKey: string,
    isClone: boolean
  ) => {
    const cfg = { ...getDefaultConfig(sticker), size: 54 };
    const tilt = index % 2 === 0 ? -4 : 4;

    return (
      <motion.button
        key={`${rowKey}-${isClone ? 'b' : 'a'}-${sticker.id}`}
        type="button"
        tabIndex={isClone ? -1 : undefined}
        onClick={() => onSelectSticker(sticker)}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        aria-label={`Customize ${sticker.name} sticker`}
        className="group relative flex min-w-[216px] sm:min-w-[236px] items-center gap-3.5 rounded-xl border border-[#E4E7EC]/80 dark:border-white/[0.1] bg-white/90 dark:bg-[#141414]/84 backdrop-blur-md px-3.5 py-2.5 text-left shadow-[0_8px_24px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-colors hover:border-[#CBD5E1] dark:hover:border-white/20 hover:bg-white dark:hover:bg-[#1B1B1B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] shrink-0"
      >
        <span
          style={{ transform: `rotate(${tilt}deg)` }}
          className="flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-[#E4E7EC]/80 dark:border-neutral-800 bg-white dark:bg-[#1B1B1B] transition-transform duration-200 ease-out group-hover:scale-110 group-hover:rotate-0"
        >
          <StickerRenderer
            sticker={sticker}
            instanceId={`strip-${rowKey}-${isClone ? 'b' : 'a'}-${sticker.id}-${index}`}
            config={cfg}
            isOffscreen={!inView}
          />
        </span>

        <span className="block min-w-0">
          <span className="block font-display text-sm font-semibold text-[#0F172A] dark:text-neutral-100 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors truncate">
            {sticker.name}
          </span>
          <span className="block mt-0.5 text-xs text-[#64748B] dark:text-neutral-400 truncate">
            {FINISH_LABELS[sticker.defaultFinish]} · {sticker.category}
          </span>
        </span>
      </motion.button>
    );
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Live moving sticker showcase"
      className={`relative z-30 -mt-32 sm:-mt-36 lg:-mt-40 overflow-x-clip bg-transparent pt-2 pb-12 lg:pb-16 transition-colors ${
        inView ? '' : 'dc-offscreen'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealMoment className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-[#475569] dark:text-neutral-300">
            <span className="font-medium text-[#0F172A] dark:text-white">
              Animated &amp; static
            </span>{' '}
            · Flat Vinyl, Glossy &amp; Prism
          </p>
          <Link
            href="/stickerbook"
            prefetch={true}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Open Stickerbook</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </RevealMoment>
      </div>

      {/* Continuous Seamless Opposing Dual-Track Marquee (Pauses on Hover, Focus & Offscreen) */}
      <div className="mt-5 space-y-3.5 mask-edge-fade-x overflow-hidden py-1">
        {/* Row 1: Smooth leftward drift */}
        <div className="dc-marquee-row overflow-hidden motion-reduce:overflow-x-auto py-0.5">
          <div className="dc-marquee-track-left flex w-max will-change-transform">
            <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
              {rowOne.map((sticker, idx) =>
                renderTile(sticker, idx, 'r1', false)
              )}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-3.5 pr-3.5 motion-reduce:hidden"
            >
              {rowOne.map((sticker, idx) =>
                renderTile(sticker, idx, 'r1', true)
              )}
            </div>
          </div>
        </div>

        {/* Row 2: Smooth rightward drift */}
        <div className="dc-marquee-row overflow-hidden motion-reduce:overflow-x-auto py-0.5">
          <div className="dc-marquee-track-right flex w-max will-change-transform">
            <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
              {rowTwo.map((sticker, idx) =>
                renderTile(sticker, idx + 1, 'r2', false)
              )}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-3.5 pr-3.5 motion-reduce:hidden"
            >
              {rowTwo.map((sticker, idx) =>
                renderTile(sticker, idx + 1, 'r2', true)
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
