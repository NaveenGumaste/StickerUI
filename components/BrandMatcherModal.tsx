'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Palette,
  Plus,
  RefreshCw,
  Share2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  BRAND_MATCHER_PRESETS,
  matchBrandStickers,
  type BrandMatchItem,
} from '@/lib/brand-matcher';
import {
  FINISH_LABELS,
  isValidHex,
  mergeWithDefaults,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  publishKit,
  type AuthUser,
  type KitStickerItem,
  type StickerKit,
} from '@/lib/data-service';
import { StickerRenderer } from './StickerRenderer';

interface BrandMatcherModalProps {
  open: boolean;
  user: AuthUser | null;
  onClose: () => void;
  onRequireAuth: (reason: string, onAuthed: (authedUser: AuthUser) => void) => void;
  onLoadIntoPack: (items: KitStickerItem[]) => void;
  onKitPublished?: (kit: StickerKit) => void;
}

const FINISH_CYCLE: StickerFinish[] = ['flat', 'glossy', 'foil'];

export function BrandMatcherModal({
  open,
  user,
  onClose,
  onRequireAuth,
  onLoadIntoPack,
  onKitPublished,
}: BrandMatcherModalProps) {
  const [vibeText, setVibeText] = useState('developer CLI changelog open source');
  const [colors, setColors] = useState<string[]>(['#2563EB', '#059669']);
  const [overrides, setOverrides] = useState<
    Record<string, { color?: string; finish?: StickerFinish }>
  >({});
  const [loadedPack, setLoadedPack] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [waking, setWaking] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishedKit, setPublishedKit] = useState<StickerKit | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const matchResult = useMemo(
    () =>
      matchBrandStickers({
        vibeText,
        brandColors: colors,
        count: 6,
      }),
    [vibeText, colors]
  );

  const resolvedItems: BrandMatchItem[] = useMemo(
    () =>
      matchResult.items.map((item) => {
        const patch = overrides[item.sticker.id];
        return {
          ...item,
          accentColor: patch?.color ?? item.accentColor,
          finish: patch?.finish ?? item.finish,
        };
      }),
    [matchResult.items, overrides]
  );

  const toKitItems = (): KitStickerItem[] =>
    resolvedItems.map((item) => ({
      stickerId: item.sticker.id,
      color: item.accentColor,
      finish: item.finish,
      peel: item.peel,
      motion: item.motion,
      size: item.size,
    }));

  const handleLoadAll = () => {
    onLoadIntoPack(toKitItems());
    setLoadedPack(true);
    window.setTimeout(() => setLoadedPack(false), 2000);
  };

  const executePublish = async (activeUser: AuthUser) => {
    setPublishing(true);
    setPublishError(null);
    setWaking(false);
    try {
      const res = await publishKit(
        {
          title: matchResult.suggestedTitle,
          description: matchResult.suggestedDescription,
          tags: matchResult.suggestedTags,
          items: toKitItems(),
          creatorName: activeUser.name,
        },
        { onWaking: () => setWaking(true) }
      );
      if (res.error || !res.kit) {
        setPublishError(res.error || 'Could not publish matched kit.');
        return;
      }
      setPublishedKit(res.kit);
      onKitPublished?.(res.kit);
    } finally {
      setPublishing(false);
      setWaking(false);
    }
  };

  const handlePublishClick = () => {
    if (!user) {
      onRequireAuth(
        'Sign in to publish this brand-matched sticker kit with a shareable link.',
        (authedUser) => {
          void executePublish(authedUser);
        }
      );
      return;
    }
    void executePublish(user);
  };

  const handleCopyPublishedUrl = async () => {
    if (!publishedKit) return;
    const url = `${window.location.origin}/kit/${publishedKit.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const updateColorSlot = (idx: number, raw: string) => {
    const formatted = (raw.startsWith('#') ? raw : `#${raw}`).toUpperCase();
    setColors((prev) => prev.map((c, i) => (i === idx ? formatted : c)));
    setPublishedKit(null);
  };

  const addColorSlot = () => {
    if (colors.length >= 3) return;
    const defaults = ['#2563EB', '#059669', '#D97706'];
    setColors((prev) => [...prev, defaults[prev.length] ?? '#111111']);
  };

  const removeColorSlot = (idx: number) => {
    if (colors.length <= 1) return;
    setColors((prev) => prev.filter((_, i) => i !== idx));
  };

  const cycleStickerFinish = (stickerId: string, current: StickerFinish) => {
    const nextIdx = (FINISH_CYCLE.indexOf(current) + 1) % FINISH_CYCLE.length;
    setOverrides((prev) => ({
      ...prev,
      [stickerId]: { ...prev[stickerId], finish: FINISH_CYCLE[nextIdx] },
    }));
    setPublishedKit(null);
  };

  const cycleStickerColor = (stickerId: string, current: string) => {
    const pool = matchResult.palette;
    if (pool.length <= 1) return;
    const idx = pool.findIndex((c) => c.toLowerCase() === current.toLowerCase());
    const next = pool[(idx + 1) % pool.length];
    setOverrides((prev) => ({
      ...prev,
      [stickerId]: { ...prev[stickerId], color: next },
    }));
    setPublishedKit(null);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-matcher-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] dark:border-neutral-800 px-6 py-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Deterministic Brand Matcher</span>
                </div>
                <h2
                  id="brand-matcher-title"
                  className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white"
                >
                  Match a 6-Sticker Kit to Your Brand
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Brand Matcher"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Inputs Row */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-7 space-y-2">
                  <label
                    htmlFor="brand-vibe-input"
                    className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                  >
                    Describe your project or vibe
                  </label>
                  <input
                    id="brand-vibe-input"
                    type="text"
                    value={vibeText}
                    onChange={(e) => {
                      setVibeText(e.target.value);
                      setOverrides({});
                      setPublishedKit(null);
                    }}
                    placeholder="e.g. matcha cafe landing page, developer CLI changelog..."
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {BRAND_MATCHER_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setVibeText(preset.vibe);
                          setColors(preset.colors);
                          setOverrides({});
                          setPublishedKit(null);
                        }}
                        className="rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#191919] px-2.5 py-1 text-[11px] font-medium text-[#475569] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                      <Palette className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>Brand Hex Colors (1–3)</span>
                    </span>
                    {colors.length < 3 && (
                      <button
                        type="button"
                        onClick={addColorSlot}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {colors.map((hex, idx) => {
                      const validHex = isValidHex(hex) ? hex : '#2563EB';
                      return (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="color"
                            aria-label={`Pick brand color ${idx + 1}`}
                            value={validHex}
                            onChange={(e) => updateColorSlot(idx, e.target.value)}
                            className="h-9 w-10 shrink-0 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] p-0.5 cursor-pointer"
                          />
                          <input
                            type="text"
                            aria-label={`Brand color ${idx + 1} hex`}
                            value={hex}
                            maxLength={7}
                            onChange={(e) => updateColorSlot(idx, e.target.value)}
                            className="flex-1 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] px-2.5 py-2 font-mono text-xs text-[#0F172A] dark:text-neutral-100 focus:border-[#2563EB] focus:outline-none"
                          />
                          {colors.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeColorSlot(idx)}
                              aria-label={`Remove color ${idx + 1}`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recommendation Summary Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717] px-4 py-3">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white truncate">
                    {matchResult.suggestedTitle}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-neutral-400">
                    Recommended finish:{' '}
                    <span className="font-semibold text-[#0F172A] dark:text-neutral-200">
                      {FINISH_LABELS[matchResult.recommendedFinish]}
                    </span>{' '}
                    · Themes: {matchResult.matchedThemes.join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {matchResult.palette.map((c) => (
                    <span
                      key={c}
                      title={c}
                      style={{ backgroundColor: c }}
                      className="h-5 w-5 rounded-full border border-black/15 dark:border-white/20"
                    />
                  ))}
                </div>
              </div>

              {/* 6 Matched Stickers Preview Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {resolvedItems.map((item) => {
                  const cfg = mergeWithDefaults(item.sticker, {
                    accentColor: item.accentColor,
                    finish: item.finish,
                    peel: item.peel,
                    trigger: item.motion,
                    size: 76,
                  });
                  return (
                    <div
                      key={item.sticker.id}
                      className="flex flex-col justify-between rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#161616] p-3.5"
                    >
                      <div className="flex h-24 items-center justify-center rounded-lg bg-[#F8FAFC] dark:bg-[#1D1D1D]">
                        <StickerRenderer sticker={item.sticker} config={cfg} />
                      </div>
                      <div className="mt-3">
                        <p className="font-display text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                          {item.sticker.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#64748B] dark:text-neutral-400 truncate">
                          {item.reason}
                        </p>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-[#F1F5F9] dark:border-neutral-800 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            cycleStickerFinish(item.sticker.id, item.finish)
                          }
                          title="Switch vinyl finish"
                          className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-neutral-800 px-2 py-0.5 text-[10px] font-medium text-[#334155] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] cursor-pointer"
                        >
                          <RefreshCw className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{FINISH_LABELS[item.finish]}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            cycleStickerColor(item.sticker.id, item.accentColor)
                          }
                          title="Cycle brand accent color"
                          aria-label={`Cycle accent color for ${item.sticker.name}`}
                          style={{ backgroundColor: item.accentColor }}
                          className="h-4.5 w-4.5 rounded-full border border-black/15 dark:border-white/25 cursor-pointer hover:scale-110 transition-transform"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Published Result Banner */}
              {publishedKit && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                      Kit published! Shareable link ready:
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-900 dark:text-emerald-200 truncate">
                      {`${window.location.origin}/kit/${publishedKit.slug}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyPublishedUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                    <Link
                      href={`/kit/${publishedKit.slug}`}
                      prefetch={true}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/40 bg-white dark:bg-[#141414] px-3 py-1.5 font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-[#1D1D1D]"
                    >
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              {publishError && (
                <p role="alert" className="text-xs text-[#DC2626] dark:text-red-400">
                  {publishError}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] px-6 py-4">
              <button
                type="button"
                onClick={handleLoadAll}
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#242424] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                {loadedPack ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Loaded into Saved Pack</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>Load All into Saved Pack</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={publishing}
                onClick={handlePublishClick}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer whitespace-nowrap"
              >
                {publishing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{waking ? 'Waking backend...' : 'Publishing...'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>Publish as Shareable Kit</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
