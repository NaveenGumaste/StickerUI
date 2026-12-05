'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import {
  ParallaxSticker,
  PointerSpotlightCard,
  RevealMoment,
} from './MotionPrimitives';

interface AboutSectionProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function AboutSection({ stickers, onSelectSticker }: AboutSectionProps) {
  const byId = (id: string) => stickers.find((s) => s.id === id);

  const palette = byId('pixel-palette');
  const zeroDeps = byId('zero-deps-seal');
  const fpsDial = byId('fps-dial');
  const crafted = byId('handcrafted-badge');
  const vinyl = byId('vinyl-record');

  const principles = [
    {
      index: '01.',
      title: 'Custom Finishes',
      body: 'Switch between Matte, Glossy Vinyl, and Prism Foil with any accent color.',
      sticker: palette,
      baseRotate: -6,
    },
    {
      index: '02.',
      title: 'Zero Dependencies',
      body: 'Pure SVG and CSS snippets. No Lottie players, libraries, or extra weight.',
      sticker: zeroDeps,
      baseRotate: 6,
    },
    {
      index: '03.',
      title: 'Smooth & Accessible',
      body: 'Lightweight 60 fps motion with reduced-motion support baked into every snippet.',
      sticker: fpsDial,
      baseRotate: -4,
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-gradient-to-b from-transparent via-white/80 to-transparent dark:via-white/[0.025] dark:to-transparent py-16 lg:py-24 transition-colors"
    >
      {/* Opposing scroll-parallax studio decals on wide screens */}
      {crafted && (
        <ParallaxSticker
          sticker={crafted}
          size={64}
          offsetY={32}
          baseRotate={-10}
          rotateRange={10}
          onSelect={onSelectSticker}
          className="hidden xl:block absolute left-8 bottom-16 z-10"
        />
      )}
      {vinyl && (
        <ParallaxSticker
          sticker={vinyl}
          size={62}
          offsetY={-28}
          baseRotate={8}
          rotateRange={12}
          onSelect={onSelectSticker}
          className="hidden xl:block absolute right-10 top-16 z-10"
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <RevealMoment className="lg:col-span-7">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Why StickerUI
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl text-balance">
              Small details make software feel cared for.
            </h2>
          </RevealMoment>

          <RevealMoment delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#475569] dark:text-neutral-400">
              Go beyond flat icons. Drop tactile motion into your UI in seconds.
            </p>
            <div className="mt-4 flex items-center gap-5 text-sm font-medium">
              <Link
                href="/changelog"
                className="inline-flex items-center gap-1.5 text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4"
              >
                <span>Changelog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy"
                className="text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white transition-colors"
              >
                Privacy
              </Link>
            </div>
          </RevealMoment>
        </div>

        {/* 3 Studio Principle Cards with Pointer Spotlight & Spring Popped-Out Stickers */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {principles.map((item, idx) => (
            <RevealMoment key={item.title} delay={0.07 * idx}>
              <div className="relative h-full">
                {item.sticker && (
                  <motion.button
                    type="button"
                    onClick={() => onSelectSticker(item.sticker!)}
                    title={`Click to customize ${item.sticker.name}`}
                    aria-label={`Customize ${item.sticker.name} sticker`}
                    style={{ rotate: item.baseRotate }}
                    whileHover={{
                      scale: 1.14,
                      y: -5,
                      rotate:
                        item.baseRotate > 0
                          ? item.baseRotate + 6
                          : item.baseRotate - 6,
                    }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="absolute -top-7 right-5 z-20 cursor-pointer rounded-full drop-shadow-[0_10px_18px_rgba(15,23,42,0.14)] dark:drop-shadow-[0_12px_22px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <StickerRenderer
                      sticker={item.sticker}
                      config={{ ...getDefaultConfig(item.sticker), size: 64 }}
                    />
                  </motion.button>
                )}

                <PointerSpotlightCard className="h-full rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#141414] transition-colors">
                  <div className="p-6 pt-8">
                    <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {item.index}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] dark:text-white pr-12">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
                      {item.body}
                    </p>
                  </div>
                </PointerSpotlightCard>
              </div>
            </RevealMoment>
          ))}
        </div>
      </div>
    </section>
  );
}
