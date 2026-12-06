'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from './StudioProvider';
import { ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  savedCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSavedPack: () => void;
}

export function Navbar({
  savedCount,
  theme,
  onToggleTheme,
  onOpenSavedPack,
}: NavbarProps) {
  const pathname = usePathname();

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F172A] dark:hover:text-white hover:underline underline-offset-4 decoration-[#2563EB]/60 dark:decoration-[#60A5FA]/80 ${
      active
        ? 'text-[#0F172A] dark:text-white font-semibold'
        : 'text-[#475569] dark:text-neutral-400'
    }`;

  return (
    <header className="sticky top-0 z-30 transition-colors">
      {/* Feathered top mist — blends seamlessly downward with zero hard bottom line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F8F9FA]/95 via-[#F8F9FA]/72 to-transparent dark:from-[#090909]/95 dark:via-[#090909]/72 dark:to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] rounded-sm"
        >
          StickerUI
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <Link
            href="/stickerbook"
            className={navLinkClass(pathname === '/stickerbook')}
          >
            Stickerbook
          </Link>
          <Link href="/#in-context" className={navLinkClass(false)}>
            In Context
          </Link>
          <Link href="/about" className={navLinkClass(pathname === '/about')}>
            About
          </Link>
          <Link
            href="/changelog"
            className={navLinkClass(pathname === '/changelog')}
          >
            Changelog
          </Link>
          <Link
            href="/privacy"
            className={navLinkClass(pathname === '/privacy')}
          >
            Privacy
          </Link>
        </nav>

        {/* Zone 3: Compact theme switch + primary Saved Pack action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white active:scale-[0.96] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSavedPack}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909]"
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">
              Saved Pack{savedCount > 0 ? ` (${savedCount})` : ''}
            </span>
          </button>
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
