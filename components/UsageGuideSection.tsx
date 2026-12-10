'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, SlidersHorizontal } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import {
  generateHtmlCss,
  generatePureSvg,
  generateReactTsx,
  getByteSizeLabel,
} from '@/lib/stickers/code-generator';
import { StickerRenderer } from './StickerRenderer';
import {
  ParallaxSticker,
  PointerSpotlightCard,
  RevealMoment,
} from './MotionPrimitives';
import { useStudio } from './StudioProvider';

interface UsageGuideSectionProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
  onOpenFirstSticker: () => void;
}

type FormatId = 'react' | 'svg' | 'html';

const FORMAT_ITEMS: {
  id: FormatId;
  index: string;
  label: string;
  title: string;
  description: string;
}[] = [
  {
    id: 'react',
    index: '01.',
    label: 'React TSX',
    title: 'React component',
    description: 'Typed props for size, color, and className.',
  },
  {
    id: 'svg',
    index: '02.',
    label: 'Pure SVG',
    title: 'Standalone SVG',
    description: 'Single file with inline styles and keyframes.',
  },
  {
    id: 'html',
    index: '03.',
    label: 'HTML + CSS',
    title: 'HTML & CSS',
    description: 'Clean markup and scoped CSS. No build step.',
  },
];

const DEMO_STICKER_IDS = [
  'verified-seal',
  'rocket-launch',
  'coffee-cup',
  'night-mode-moon',
];

export function UsageGuideSection({
  stickers,
  onSelectSticker,
  onOpenFirstSticker,
}: UsageGuideSectionProps) {
  const { trackStickerCopy } = useStudio();
  const [activeFormat, setActiveFormat] = useState<FormatId>('react');
  const [demoIndex, setDemoIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const rocket = stickers.find((s) => s.id === 'rocket-launch');
  const starburst = stickers.find((s) => s.id === 'gold-starburst');

  const demoStickers = useMemo(() => {
    const map = new Map(stickers.map((s) => [s.id, s]));
    const picked = DEMO_STICKER_IDS.map((id) => map.get(id)).filter(
      (s): s is StickerDefinition => Boolean(s)
    );
    return picked.length > 0 ? picked : stickers.slice(0, 4);
  }, [stickers]);

  const activeDemoSticker = demoStickers[demoIndex % demoStickers.length];

  const { fullCode, previewLines, byteLabel } = useMemo(() => {
    if (!activeDemoSticker) {
      return { fullCode: '', previewLines: '', byteLabel: '0 B' };
    }
    const cfg = getDefaultConfig(activeDemoSticker);
    const code =
      activeFormat === 'react'
        ? generateReactTsx(activeDemoSticker, cfg)
        : activeFormat === 'svg'
          ? generatePureSvg(activeDemoSticker, cfg)
          : generateHtmlCss(activeDemoSticker, cfg);

    const lines = code.split('\n');
    const remaining = lines.length - 16;
    const moreLine =
      activeFormat === 'react'
        ? `// ... ${remaining} more lines ready on copy`
        : `<!-- ... ${remaining} more lines ready on copy -->`;
    const preview =
      lines.length > 16 ? `${lines.slice(0, 16).join('\n')}\n${moreLine}` : code;

    return {
      fullCode: code,
      previewLines: preview,
      byteLabel: getByteSizeLabel(code),
    };
  }, [activeDemoSticker, activeFormat]);

  const handleCopyPreview = async () => {
    if (!fullCode) return;
    try {
      await navigator.clipboard.writeText(fullCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    if (activeDemoSticker) {
      trackStickerCopy(
        activeDemoSticker.id,
        activeFormat === 'react' ? 'tsx' : activeFormat
      );
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* Supported Export Formats + Interactive Linear-style Code Inspector */}
      <section
        id="formats"
        className="relative overflow-x-clip bg-transparent py-16 lg:py-24 transition-colors"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealMoment className="max-w-xl">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Export Formats
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl text-balance">
              Three formats, ready to paste.
            </h2>
            <p className="mt-2 text-base text-[#475569] dark:text-neutral-400">
              Pick a format and copy directly.
            </p>
          </RevealMoment>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left 5 cols: Interactive Format Selector List */}
            <div className="lg:col-span-5 divide-y divide-[#E4E7EC] dark:divide-neutral-800/90 border-t border-b border-[#E4E7EC] dark:border-neutral-800/90">
              {FORMAT_ITEMS.map((item, idx) => {
                const isActive = activeFormat === item.id;
                return (
                  <RevealMoment key={item.id} delay={0.04 * idx}>
                    <button
                      type="button"
                      onClick={() => setActiveFormat(item.id)}
                      className={`w-full py-5 px-4 text-left transition-colors cursor-pointer rounded-lg my-1 ${
                        isActive
                          ? 'bg-white dark:bg-[#141414] shadow-2xs ring-1 ring-[#E4E7EC] dark:ring-neutral-800'
                          : 'hover:bg-white/60 dark:hover:bg-[#121212]/70'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isActive
                              ? 'text-[#2563EB] dark:text-[#60A5FA]'
                              : 'text-[#64748B] dark:text-neutral-500'
                          }`}
                        >
                          {item.index} {item.label}
                        </span>
                        {isActive && (
                          <span className="font-mono text-[11px] text-[#64748B] dark:text-neutral-400 tabular-nums">
                            {byteLabel}
                          </span>
                        )}
                      </span>
                      <span className="block mt-1.5 font-display text-lg font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </span>
                      <span className="block mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
                        {item.description}
                      </span>
                    </button>
                  </RevealMoment>
                );
              })}
            </div>

            {/* Right 7 cols: Live Interactive Output Window */}
            <RevealMoment delay={0.08} className="lg:col-span-7">
              <PointerSpotlightCard
                spotlightTone="dark-surface"
                className="rounded-2xl border border-neutral-800 bg-[#111111] dark:bg-[#121212] shadow-[0_18px_42px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.7)]"
              >
                {/* Top Bar: Animated Format Tabs + Copy Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/90 px-4 py-3 sm:px-5">
                  <div
                    role="tablist"
                    aria-label="Live code format preview"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] p-1 border border-neutral-800/80"
                  >
                    {FORMAT_ITEMS.map((item) => {
                      const active = activeFormat === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveFormat(item.id)}
                          className={`relative rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'text-neutral-950'
                              : 'text-neutral-400 hover:text-neutral-200'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="export-format-tab"
                              transition={{
                                type: 'spring',
                                stiffness: 420,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-md bg-white"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    {activeDemoSticker && (
                      <button
                        type="button"
                        onClick={() => onSelectSticker(activeDemoSticker)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-[#1A1A1A] px-2.5 py-1.5 text-xs font-medium text-neutral-300 hover:border-neutral-700 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <SlidersHorizontal
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Customize</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyPreview}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        copied
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white text-neutral-950 hover:bg-neutral-200'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Snippet</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Mini Sticker Switcher Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/80 bg-[#161616] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    {demoStickers.map((sticker, idx) => {
                      const selected = idx === demoIndex;
                      return (
                        <motion.button
                          key={sticker.id}
                          type="button"
                          onClick={() => setDemoIndex(idx)}
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          title={`Preview code for ${sticker.name}`}
                          aria-label={`Preview code for ${sticker.name}`}
                          className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#60A5FA] bg-[#1E1E1E]'
                              : 'border-neutral-800 bg-[#141414] opacity-70 hover:opacity-100 hover:border-neutral-700'
                          }`}
                        >
                          <StickerRenderer
                            sticker={sticker}
                            instanceId={`usage-demo-${sticker.id}`}
                            config={{ ...getDefaultConfig(sticker), size: 34 }}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                  {activeDemoSticker && (
                    <p className="font-mono text-xs text-neutral-400 tabular-nums">
                      {activeDemoSticker.name} · {byteLabel}
                    </p>
                  )}
                </div>

                {/* Readable Code Output */}
                <div className="overflow-x-auto p-4 sm:p-5">
                  <pre className="font-mono text-xs leading-relaxed text-neutral-300">
                    <code>{previewLines}</code>
                  </pre>
                </div>
              </PointerSpotlightCard>
            </RevealMoment>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Band with Dual Popped-Out Parallax Stickers */}
      <section
        id="guide"
        className="relative overflow-x-clip bg-gradient-to-b from-transparent via-white/75 to-transparent dark:via-white/[0.02] dark:to-transparent py-16 lg:py-24 transition-colors"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealMoment>
            <div className="relative">
              {rocket && (
                <ParallaxSticker
                  sticker={rocket}
                  size={70}
                  offsetY={22}
                  baseRotate={12}
                  rotateRange={8}
                  onSelect={onSelectSticker}
                  className="hidden md:block absolute -top-9 right-10 z-20"
                />
              )}
              {starburst && (
                <ParallaxSticker
                  sticker={starburst}
                  size={58}
                  offsetY={-18}
                  baseRotate={-10}
                  rotateRange={10}
                  onSelect={onSelectSticker}
                  className="hidden lg:block absolute -bottom-7 left-10 z-20"
                />
              )}

              <PointerSpotlightCard className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#141414] shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <div className="flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
                  <div className="max-w-xl">
                    <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                      Get Started
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl text-balance">
                      Customize before you copy.
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
                      Adjust size, color, finish, peel, and motion across
                      animated and static stickers.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      href="/stickerbook"
                      prefetch={true}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      <span>Open Stickerbook</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={onOpenFirstSticker}
                      className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#0F172A] dark:text-neutral-100 hover:border-[#94A3B8] dark:hover:border-neutral-700 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Live Customizer
                    </button>
                  </div>
                </div>
              </PointerSpotlightCard>
            </div>
          </RevealMoment>
        </div>
      </section>
    </>
  );
}
