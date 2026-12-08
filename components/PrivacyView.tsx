'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck, Trash2 } from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import { ParallaxSticker, RevealMoment } from './MotionPrimitives';
import { useStudio } from './StudioProvider';

const STORAGE_KEYS = [
  {
    key: 'stickerui:saved-pack:v1',
    purpose: 'Saved Pack Selection',
    details:
      'Stores the list of sticker IDs you bookmark so your export bundle stays intact across reloads.',
  },
  {
    key: 'stickerui:custom-configs:v1',
    purpose: 'Live Customizer Presets',
    details:
      'Remembers your chosen size, accent hex tint, animation speed, and physical finish per sticker.',
  },
  {
    key: 'stickerui:theme:v1',
    purpose: 'Studio Appearance',
    details:
      'Saves whether you prefer the default Light studio surface or Dark Mode.',
  },
];

const PRIVACY_PRINCIPLES = [
  {
    number: '01',
    title: 'Zero Ad Trackers or Cookies',
    body: 'StickerUI never loads third-party ad pixels, session recorders, behavioral analytics, or cross-site tracking cookies. Browsing, searching, and customizing stickers stays completely private in your browser.',
  },
  {
    number: '02',
    title: 'Optional Accounts & Public Creations',
    body: 'You never need an account to browse or copy code. If you choose to create an email and password account to publish a Sticker Kit or share a Studio canvas, only your display name, account record, and published creations are stored in AWS Amplify PostgreSQL (or local browser preview mode when offline).',
  },
  {
    number: '03',
    title: 'Anonymous Copy Counts & Clean Code',
    body: 'Copying a sticker increments an anonymous aggregate counter (sticker ID and format only—never your IP, user ID, or page content). Exported SVG, HTML, and React snippets contain zero network calls.',
  },
];

export function PrivacyView() {
  const {
    theme,
    savedIds,
    customConfigs,
    selectSticker,
    clearAllLocalData,
  } = useStudio();
  const [justCleared, setJustCleared] = useState(false);

  const stickerMap = useMemo(() => {
    const map = new Map<string, StickerDefinition>();
    for (const sticker of STICKER_CATALOG) {
      map.set(sticker.id, sticker);
    }
    return map;
  }, []);

  const privacyLockSticker =
    stickerMap.get('privacy-lock') ?? STICKER_CATALOG[0];
  const shieldSticker =
    stickerMap.get('shield-guard') ?? STICKER_CATALOG[0];
  const zeroDepsSticker =
    stickerMap.get('zero-deps-seal') ?? STICKER_CATALOG[0];

  const customConfigCount = Object.keys(customConfigs).length;
  const hasStoredData =
    savedIds.length > 0 || customConfigCount > 0 || theme === 'dark';
  const showClearedConfirmation = justCleared && !hasStoredData;

  const handleClearData = () => {
    clearAllLocalData();
    setJustCleared(true);
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Header Section */}
      <section className="relative bg-transparent">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-4 text-sm font-medium">
                <Link
                  href="/"
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 text-slate-600 dark:text-neutral-400 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Home
                </Link>
                <span
                  aria-hidden="true"
                  className="text-slate-300 dark:text-neutral-700"
                >
                  ·
                </span>
                <Link
                  href="/stickerbook"
                  prefetch={true}
                  className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 transition-colors"
                >
                  Open Stickerbook
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA] mb-3">
                Transparent Data Policy · Updated December 2026
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 leading-[1.08]">
                Privacy Policy
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-neutral-400 leading-relaxed max-w-[60ch]">
                Browsing, customizing, and copying stickers requires no account and leaves zero ad-tracking footprint. Optional email and password accounts only store the kits and Studio canvases you explicitly publish.
              </p>
            </div>

            {privacyLockSticker && (
              <div className="hidden md:block shrink-0 pb-1">
                <ParallaxSticker
                  sticker={privacyLockSticker}
                  size={88}
                  offsetY={18}
                  baseRotate={-6}
                  rotateRange={6}
                  onSelect={selectSticker}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-16">
        {/* Three Core Privacy Commitments */}
        <section aria-labelledby="privacy-commitments-heading">
          <RevealMoment>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-neutral-500 mb-2">
              How StickerUI Works
            </p>
            <h2
              id="privacy-commitments-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50"
            >
              Minimal data, zero surveillance
            </h2>
          </RevealMoment>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIVACY_PRINCIPLES.map((item, idx) => (
              <RevealMoment key={item.number} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#121212] p-6 shadow-sm shadow-slate-900/[0.02] dark:shadow-black/40">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-neutral-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </RevealMoment>
            ))}
          </div>
        </section>

        {/* Interactive Local Browser Data Control */}
        <section aria-labelledby="local-data-heading">
          <RevealMoment>
            <div className="relative rounded-2xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-sm shadow-slate-900/[0.03] dark:shadow-black/40">
              {/* Popped-out clickable Shield Guard sticker */}
              {shieldSticker && (
                <motion.button
                  type="button"
                  onClick={() => selectSticker(shieldSticker)}
                  title={`Click to customize ${shieldSticker.name}`}
                  aria-label={`Customize ${shieldSticker.name} sticker`}
                  whileHover={{ scale: 1.12, rotate: -10 }}
                  whileTap={{ scale: 0.94 }}
                  style={{ rotate: -6 }}
                  className="hidden sm:flex absolute -top-7 -right-5 z-10 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
                >
                  <StickerRenderer
                    sticker={shieldSticker}
                    config={{ ...getDefaultConfig(shieldSticker), size: 70 }}
                  />
                </motion.button>
              )}

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-neutral-800/90">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#60A5FA] mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="font-mono text-xs uppercase tracking-[0.14em]">
                      Live Browser Inspection
                    </span>
                  </div>
                  <h2
                    id="local-data-heading"
                    className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-50"
                  >
                    Your Local Browser Data
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                    Your local Saved Pack, custom sticker presets, and theme preference live in your browser&apos;s <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#1B1B1B] text-slate-800 dark:text-neutral-200">localStorage</code>. Clear them anytime below without affecting published kits.
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleClearData}
                    disabled={!hasStoredData}
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer bg-[#111111] text-white hover:bg-[#262626] active:scale-[0.98] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear Local Data
                  </button>

                  {showClearedConfirmation && (
                    <p
                      role="status"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                    >
                      <Check className="w-3.5 h-3.5" />
                      All local StickerUI data cleared.
                    </p>
                  )}
                </div>
              </div>

              {/* Live Metric Strip (Plain typography, no nested card clutter) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-slate-100 dark:border-neutral-800/90">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500">
                    Saved Pack Stickers
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
                    {savedIds.length}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500">
                    Customized Presets
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
                    {customConfigCount}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500">
                    Active Theme
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-slate-900 dark:text-neutral-50 capitalize">
                    {theme}
                  </p>
                </div>
              </div>

              {/* Exact Key Breakdown */}
              <div className="pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-neutral-500 mb-4">
                  Browser Storage Keys Used
                </p>
                <div className="divide-y divide-slate-100 dark:divide-neutral-800/90">
                  {STORAGE_KEYS.map((entry) => (
                    <div
                      key={entry.key}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                    >
                      <div className="shrink-0">
                        <code className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                          {entry.key}
                        </code>
                        <p className="text-xs font-semibold text-slate-900 dark:text-neutral-100 mt-0.5">
                          {entry.purpose}
                        </p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-neutral-400 sm:text-right max-w-md leading-relaxed">
                        {entry.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealMoment>
        </section>

        {/* Bottom Note with Clickable Zero-Deps Sticker */}
        <RevealMoment>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-slate-200/80 dark:border-neutral-800/90">
            <div className="max-w-xl">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-neutral-50">
                Questions about exported SVG & React snippets?
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                Every snippet generated by StickerUI is plain, readable markup you can audit line-by-line before pasting into production codebases.
              </p>
            </div>

            {zeroDepsSticker && (
              <motion.button
                type="button"
                onClick={() => selectSticker(zeroDepsSticker)}
                title={`Click to customize ${zeroDepsSticker.name}`}
                aria-label={`Customize ${zeroDepsSticker.name} sticker`}
                whileHover={{ scale: 1.08, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 rounded-xl border border-slate-200/90 dark:border-neutral-800 bg-white dark:bg-[#1B1B1B] px-4 py-2.5 cursor-pointer hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/60 dark:hover:bg-[#232323] transition-colors shrink-0"
              >
                <StickerRenderer
                  sticker={zeroDepsSticker}
                  config={{ ...getDefaultConfig(zeroDepsSticker), size: 36 }}
                />
                <span className="text-left">
                  <span className="block text-xs font-semibold text-slate-900 dark:text-neutral-100">
                    Inspect Zero Deps Seal
                  </span>
                  <span className="block font-mono text-[11px] text-slate-500 dark:text-neutral-400">
                    Click to view clean SVG
                  </span>
                </span>
              </motion.button>
            )}
          </div>
        </RevealMoment>
      </div>
    </div>
  );
}
