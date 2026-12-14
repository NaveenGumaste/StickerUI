'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { useInView } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import { triggerThemeViewTransition } from './ui/animated-theme-toggler';
import type { ThemeMode } from './StudioProvider';

const wordmark = 'StickerUI';
const themeOptions = [
  { mode: 'light', label: 'Light', Icon: Sun },
  { mode: 'dark', label: 'Dark', Icon: Moon },
] as const;

interface FooterProps {
  theme: ThemeMode;
  stickers: StickerDefinition[];
  onSetTheme: (next: ThemeMode) => void;
  onOpenSavedPack: () => void;
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function Footer({
  theme,
  stickers,
  onSetTheme,
  onOpenSavedPack,
  onSelectSticker,
}: FooterProps) {
  const crafted = stickers.find((s) => s.id === 'handcrafted-badge');
  const moon = stickers.find((s) => s.id === 'night-mode-moon');
  const leadSticker =
    stickers.find((s) => s.id === 'octo-buddy') ?? stickers[0];
  const revealRef = useRef<HTMLDivElement>(null);
  const inView = useInView(revealRef, { amount: 0.25 });

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-white/70 to-white dark:via-[#0D0D0D]/75 dark:to-[#0D0D0D] transition-colors">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Interactive Mini Decals */}
          <div className="md:col-span-5">
            <Link
              href="/"
              prefetch={true}
              className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white"
            >
              StickerUI
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
              Animated SVG stickers for React, HTML, and CSS. Zero dependencies.
            </p>

            {/* Tasteful clickable studio stickers */}
            <div className="mt-5 flex items-center gap-3">
              {crafted && (
                <button
                  type="button"
                  onClick={() => onSelectSticker(crafted)}
                  title="Inspect Crafted Seal sticker"
                  aria-label="Inspect Crafted Seal sticker"
                  className="-rotate-6 transition-transform hover:scale-110 cursor-pointer"
                >
                  <StickerRenderer
                    sticker={crafted}
                    instanceId="footer-crafted"
                    config={{ ...getDefaultConfig(crafted), size: 46 }}
                  />
                </button>
              )}
              {moon && (
                <button
                  type="button"
                  onClick={() => onSelectSticker(moon)}
                  title="Inspect Night Mode Moon sticker"
                  aria-label="Inspect Night Mode Moon sticker"
                  className="rotate-6 transition-transform hover:scale-110 cursor-pointer"
                >
                  <StickerRenderer
                    sticker={moon}
                    instanceId="footer-moon"
                    config={{ ...getDefaultConfig(moon), size: 46 }}
                  />
                </button>
              )}
              <span className="text-xs text-[#64748B] dark:text-neutral-500">
                Click any sticker to copy.
              </span>
            </div>
          </div>

          {/* Column 2: Library */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
              Library
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569] dark:text-neutral-400">
              <li>
                <Link
                  href="/stickerbook"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Stickerbook
                </Link>
              </li>
              <li>
                <Link
                  href="/studio"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Sticker Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Community Kits
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Creator Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/#formats"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Export Formats
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSavedPack}
                  className="text-left hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Saved Pack
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio Pages */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
              Project
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569] dark:text-neutral-400">
              <li>
                <Link
                  href="/about"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  About StickerUI
                </Link>
              </li>
              <li>
                <Link
                  href="/changelog"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  prefetch={true}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (leadSticker) onSelectSticker(leadSticker);
                  }}
                  className="text-left hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Live Customizer
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Appearance Switch */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
              Appearance
            </h3>
            <div
              role="group"
              aria-label="Theme mode"
              className="mt-3.5 inline-grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1 dark:border-neutral-700 dark:bg-[#1C1C1C]"
            >
              {themeOptions.map(({ mode, label, Icon }) => {
                const selected = theme === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={selected}
                    onClick={(e) => {
                      if (selected) return;
                      triggerThemeViewTransition({
                        originEl: e.currentTarget,
                        nextTheme: mode,
                        apply: onSetTheme,
                        duration: 460,
                        variant: 'circle',
                      });
                    }}
                    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#60A5FA] ${
                      selected
                        ? 'bg-[#0F172A] text-white shadow-xs dark:bg-white dark:text-neutral-950'
                        : 'text-[#475569] hover:bg-white hover:text-[#0F172A] dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Bottom Quiet Copyright Bar with feathered hairline divider */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="pt-4">
            <div
              aria-hidden="true"
              className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-[#E4E7EC] to-transparent dark:via-neutral-800/90"
            />
            <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#64748B] dark:text-neutral-500 sm:flex-row sm:items-center">
              <p>© 2026 StickerUI</p>
              <p className="font-mono">MIT License · Open source</p>
            </div>
          </div>
        </div>

        {/* Keep the trigger stationary as the letters rise through the footer edge. */}
        <div
          ref={revealRef}
          aria-hidden="true"
          className="pointer-events-none relative z-10 flex w-full select-none justify-center pt-2 sm:pt-4"
        >
          <div
            data-visible={inView}
            className="footer-wordmark relative flex font-display text-[clamp(3.5rem,18vw,16.25rem)] font-bold leading-[0.82] tracking-[-0.045em]"
          >
            {Array.from(wordmark, (letter, index) => (
              <span
                key={letter}
                style={{ '--letter-index': index } as React.CSSProperties}
                className="bg-[radial-gradient(ellipse_300%_116%_at_50%_100%,#172554_0%,#1D4ED8_24%,#2563EB_44%,#60A5FA_66%,#BFDBFE_82%,#EBF4FF_92%,#F8FBFF_100%)] dark:bg-[radial-gradient(ellipse_300%_116%_at_50%_100%,#1D4ED8_0%,#2563EB_22%,#3B82F6_42%,#7DD3FC_64%,#DBEAFE_80%,#F0F7FF_91%,#FFFFFF_100%)] bg-clip-text text-transparent"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
