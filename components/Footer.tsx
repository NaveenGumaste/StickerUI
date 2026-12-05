'use client';

import React from 'react';
import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import type { ThemeMode } from './StudioProvider';

interface FooterProps {
  totalCount: number;
  theme: ThemeMode;
  onSetTheme: (next: ThemeMode) => void;
  onOpenSavedPack: () => void;
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function Footer({
  totalCount,
  theme,
  onSetTheme,
  onOpenSavedPack,
  onSelectSticker,
}: FooterProps) {
  const crafted = STICKER_CATALOG.find((s) => s.id === 'handcrafted-badge');
  const moon = STICKER_CATALOG.find((s) => s.id === 'night-mode-moon');

  return (
    <footer className="border-t border-[#E4E7EC] dark:border-neutral-800/90 bg-white dark:bg-[#0D0D0D] transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Interactive Mini Decals */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white"
            >
              StickerUI
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
              A studio foundry of {totalCount} animated die-cut vector stickers
              built for real interfaces. Zero runtime dependencies, instant
              React TSX, Pure SVG, and HTML/CSS copy-paste.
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
                    config={{ ...getDefaultConfig(moon), size: 46 }}
                  />
                </button>
              )}
              <span className="text-xs text-[#64748B] dark:text-neutral-500">
                Click any sticker on this site to copy its code.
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
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Stickerbook
                </Link>
              </li>
              <li>
                <Link
                  href="/#in-context"
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  In Context
                </Link>
              </li>
              <li>
                <Link
                  href="/#formats"
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Export Formats
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSavedPack}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Saved Pack
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio Pages */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
              Studio
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569] dark:text-neutral-400">
              <li>
                <Link
                  href="/#about"
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  About StickerUI
                </Link>
              </li>
              <li>
                <Link
                  href="/changelog"
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSticker(STICKER_CATALOG[0])}
                  className="hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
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
            <p className="mt-3 text-xs leading-relaxed text-[#64748B] dark:text-neutral-400">
              Switch between studio paper light and obsidian dark mode.
            </p>
            <div
              role="group"
              aria-label="Theme mode"
              className="mt-3 inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#141414] p-1"
            >
              <button
                type="button"
                onClick={() => onSetTheme('light')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  theme === 'light'
                    ? 'bg-white text-[#0F172A] shadow-2xs'
                    : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => onSetTheme('dark')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-white text-neutral-950 shadow-2xs'
                    : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E4E7EC] dark:border-neutral-800/90 pt-6 text-xs text-[#64748B] dark:text-neutral-500 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © 2026 StickerUI · {totalCount} animated die-cut vector stickers
          </p>
          <p className="font-mono">MIT License · Zero tracking · Local-first</p>
        </div>
      </div>
    </footer>
  );
}
