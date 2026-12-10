'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { useHydratedReducedMotion } from './MotionPrimitives';
import { StickerRenderer } from './StickerRenderer';
import { triggerThemeViewTransition } from './ui/animated-theme-toggler';
import type { ThemeMode } from './StudioProvider';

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
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useHydratedReducedMotion();

  // Document scroll velocity for physical squash-and-expand elasticity
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 170,
    damping: 32,
    mass: 0.42,
    restDelta: 0.5,
  });

  // Continuous scroll progress over the bottom reveal stage (consistent travel on mobile & desktop)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 112%', 'end end'],
  });

  // Critically damped spring removes discrete wheel ticks and mobile address-bar jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
    restDelta: 0.0005,
  });

  // Layered parallax rise: atmospheric glow leads slightly ahead of the StickerUI wordmark
  const glowY = useTransform(smoothProgress, [0.04, 0.96], ['58%', '4%']);
  const glowOpacity = useTransform(smoothProgress, [0.04, 0.52, 0.96], [0, 0.78, 1]);
  const glowScaleX = useTransform(smoothProgress, [0.04, 0.96], [0.95, 1]);
  const glowScaleY = useTransform(
    [smoothProgress, smoothVelocity],
    ([p, v]: number[]) => {
      const clamped = Math.min(Math.max(p, 0), 1);
      const riseScale = 0.94 + clamped * 0.075;
      const speedRatio = Math.min(Math.abs(v) / 2600, 1);
      return riseScale * (1 - speedRatio * 0.075);
    }
  );
  const crestOpacity = useTransform(smoothProgress, [0.28, 0.96], [0, 1]);

  const wordmarkY = useTransform(smoothProgress, [0.18, 0.96], ['86%', '16%']);
  const wordmarkOpacity = useTransform(
    smoothProgress,
    [0.18, 0.62, 0.96],
    [0, 0.72, 0.96]
  );

  // Dynamic velocity-linked scaling: subtly compresses under fast scroll, expands when stationary
  const wordmarkScaleY = useTransform(
    [smoothProgress, smoothVelocity],
    ([p, v]: number[]) => {
      const clamped = Math.min(Math.max(p, 0), 1);
      const riseScale = 0.955 + clamped * 0.06;
      const speedRatio = Math.min(Math.abs(v) / 2400, 1);
      return riseScale * (1 - speedRatio * 0.09);
    }
  );

  const wordmarkScaleX = useTransform(
    [smoothProgress, smoothVelocity],
    ([p, v]: number[]) => {
      const clamped = Math.min(Math.max(p, 0), 1);
      const riseScale = 0.985 + clamped * 0.021;
      const speedRatio = Math.min(Math.abs(v) / 2400, 1);
      return riseScale * (1 - speedRatio * 0.025);
    }
  );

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
            <div
              role="group"
              aria-label="Theme mode"
              className="mt-3.5 inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#141414] p-1"
            >
              <button
                type="button"
                onClick={(e) => {
                  if (theme === 'light') return;
                  triggerThemeViewTransition({
                    originEl: e.currentTarget,
                    nextTheme: 'light',
                    apply: onSetTheme,
                    duration: 460,
                    variant: 'circle',
                  });
                }}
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
                onClick={(e) => {
                  if (theme === 'dark') return;
                  triggerThemeViewTransition({
                    originEl: e.currentTarget,
                    nextTheme: 'dark',
                    apply: onSetTheme,
                    duration: 460,
                    variant: 'circle',
                  });
                }}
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
      </div>

      {/* Scroll-tracked bottom reveal stage (consistent travel distance on mobile & desktop) */}
      <div ref={stageRef} className="relative">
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

        {/* Rising wide dark-blue to light-blue to soft-white radial gradient with silky Gaussian blur */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center overflow-visible"
        >
          <motion.div
            style={
              prefersReduced
                ? { y: '4%', opacity: 1, scaleX: 1, scaleY: 1 }
                : {
                    y: glowY,
                    opacity: glowOpacity,
                    scaleX: glowScaleX,
                    scaleY: glowScaleY,
                  }
            }
            className="relative h-[300px] w-[165vw] max-w-[2600px] sm:h-[420px] lg:h-[520px] origin-bottom transform-gpu will-change-transform"
          >
            {/* Light mode: 8-stop silky dark-blue -> royal -> sky -> pale-ice -> soft white horizon */}
            <div className="h-full w-full transform-gpu blur-[64px] sm:blur-[96px] lg:blur-[116px] bg-[radial-gradient(ellipse_78%_76%_at_50%_100%,rgba(23,37,84,0.72)_0%,rgba(29,78,216,0.58)_16%,rgba(37,99,235,0.44)_32%,rgba(59,130,246,0.29)_48%,rgba(125,180,252,0.18)_62%,rgba(191,219,254,0.12)_74%,rgba(241,247,255,0.28)_86%,transparent_100%)] dark:hidden" />
            <motion.div
              style={prefersReduced ? { opacity: 1 } : { opacity: crestOpacity }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%] transform-gpu blur-[44px] sm:blur-[64px] bg-[radial-gradient(ellipse_74%_72%_at_50%_40%,rgba(255,255,255,0.82)_0%,rgba(248,251,255,0.48)_44%,rgba(255,255,255,0.14)_74%,transparent_100%)] dark:hidden"
            />

            {/* Dark mode: 8-stop deep sapphire -> royal -> azure -> ice-blue -> delicate luminous white mist */}
            <div className="hidden h-full w-full transform-gpu blur-[70px] sm:blur-[104px] lg:blur-[124px] bg-[radial-gradient(ellipse_80%_78%_at_50%_100%,rgba(23,37,84,0.96)_0%,rgba(29,78,216,0.80)_16%,rgba(37,99,235,0.58)_34%,rgba(59,130,246,0.36)_50%,rgba(125,180,252,0.21)_64%,rgba(191,219,254,0.12)_76%,rgba(240,247,255,0.06)_88%,transparent_100%)] dark:block" />
            <motion.div
              style={prefersReduced ? { opacity: 1 } : { opacity: crestOpacity }}
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-[64%] transform-gpu blur-[56px] sm:blur-[84px] bg-[radial-gradient(ellipse_64%_58%_at_50%_54%,rgba(244,249,255,0.16)_0%,rgba(255,255,255,0.08)_42%,rgba(240,247,255,0.02)_74%,transparent_100%)] dark:block"
            />
          </motion.div>
        </div>

        {/* Rising monumental brand wordmark anchored to the bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 flex w-full select-none justify-center overflow-hidden pt-2 sm:pt-4"
        >
          <motion.span
            style={
              prefersReduced
                ? { y: '16%', opacity: 0.96, scaleX: 1, scaleY: 1 }
                : {
                    y: wordmarkY,
                    opacity: wordmarkOpacity,
                    scaleX: wordmarkScaleX,
                    scaleY: wordmarkScaleY,
                  }
            }
            className="block whitespace-nowrap origin-bottom bg-[radial-gradient(ellipse_94%_116%_at_50%_100%,#172554_0%,#1D4ED8_24%,#2563EB_44%,#60A5FA_66%,#BFDBFE_82%,#EBF4FF_92%,#F8FBFF_100%)] dark:bg-[radial-gradient(ellipse_94%_116%_at_50%_100%,#1D4ED8_0%,#2563EB_22%,#3B82F6_42%,#7DD3FC_64%,#DBEAFE_80%,#F0F7FF_91%,#FFFFFF_100%)] bg-clip-text font-display text-[clamp(3.5rem,18vw,16.25rem)] font-bold leading-[0.82] tracking-[-0.045em] text-transparent transform-gpu will-change-transform"
          >
            StickerUI
          </motion.span>
        </div>
      </div>
    </footer>
  );
}
