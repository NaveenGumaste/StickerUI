'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  GitFork,
  Loader2,
  Share2,
  Sparkles,
} from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { mergeWithDefaults } from '@/lib/stickers/types';
import {
  getCachedPublicKitsSnapshot,
  KIT_VIBE_TAGS,
  listPublicKits,
  remixKit,
  type KitSortMode,
  type StickerKit,
} from '@/lib/data-service';
import { StickerRenderer } from './StickerRenderer';
import { useStudio } from './StudioProvider';

const STICKER_MAP = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

const SORT_TABS: { id: KitSortMode; label: string }[] = [
  { id: 'trending', label: 'Trending' },
  { id: 'most-remixed', label: 'Most Remixed' },
  { id: 'newest', label: 'Newest' },
];

export function CommunityView() {
  const { loadKitIntoPack, openSavedPack, openBrandMatcher } = useStudio();
  const [sortBy, setSortBy] = useState<KitSortMode>('trending');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [kits, setKits] = useState<StickerKit[]>([]);
  const [loading, setLoading] = useState(true);
  const [waking, setWaking] = useState(false);
  const [remixedSlug, setRemixedSlug] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const cached = getCachedPublicKitsSnapshot({ sortBy, tag: activeTag });
      if (cached.hasCache && !cancelled) {
        setKits(cached.kits);
        setLoading(false);
        if (cached.isFresh) {
          return;
        }
      }
      try {
        const data = await listPublicKits(
          { sortBy, tag: activeTag },
          {
            onWaking: () => {
              if (!cancelled) setWaking(true);
            },
          }
        );
        if (!cancelled) {
          setKits(data);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setWaking(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sortBy, activeTag]);

  const handleSelectTag = (nextTag: string | null) => {
    if (nextTag === activeTag) return;
    const cached = getCachedPublicKitsSnapshot({ sortBy, tag: nextTag });
    if (cached.hasCache) {
      setKits(cached.kits);
      setLoading(false);
    } else {
      setLoading(true);
    }
    setWaking(false);
    setActiveTag(nextTag);
  };

  const handleSelectSort = (nextSort: KitSortMode) => {
    if (nextSort === sortBy) return;
    const cached = getCachedPublicKitsSnapshot({ sortBy: nextSort, tag: activeTag });
    if (cached.hasCache) {
      setKits(cached.kits);
      setLoading(false);
    } else {
      setLoading(true);
    }
    setWaking(false);
    setSortBy(nextSort);
  };

  const handleQuickRemix = async (kit: StickerKit) => {
    loadKitIntoPack(kit.items);
    setRemixedSlug(kit.slug);
    window.setTimeout(() => {
      setRemixedSlug((prev) => (prev === kit.slug ? null : prev));
    }, 2000);

    const updatedCount = await remixKit(kit.slug);
    if (updatedCount !== null) {
      setKits((prev) =>
        prev.map((k) =>
          k.slug === kit.slug ? { ...k, remixCount: updatedCount } : k
        )
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
            Community Gallery
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
            Shareable Sticker Kits
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-neutral-400">
            Browse curated color-matched vinyl sets published by makers, or remix
            any kit straight into your Saved Pack.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openBrandMatcher}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#1E1E1E] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
          >
            <Sparkles
              className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <span>Brand Matcher</span>
          </button>

          <button
            type="button"
            onClick={() => openSavedPack('pack')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Publish Your Pack</span>
          </button>
        </div>
      </div>

      {/* Controls: Vibe Tags & Sort */}
      <div className="mt-8 flex flex-col gap-3 border-b border-[#E4E7EC] dark:border-neutral-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectTag(null)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeTag === null
                ? 'bg-[#111111] dark:bg-white text-white dark:text-neutral-950'
                : 'border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] text-[#475569] dark:text-neutral-300 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            All Kits
          </button>
          {KIT_VIBE_TAGS.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleSelectTag(active ? null : tag)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] dark:bg-white text-white dark:text-neutral-950'
                    : 'border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] text-[#475569] dark:text-neutral-300 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Sort community kits"
          className="inline-flex items-center gap-1 self-start rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#131313] p-1 sm:self-auto"
        >
          {SORT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectSort(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                sortBy === tab.id
                  ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                  : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Waking notice */}
      {waking && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-4 py-3 text-xs text-[#1D4ED8] dark:text-[#93C5FD]"
        >
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Waking backend... loading community kits.</span>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212]"
            />
          ))}
        </div>
      ) : kits.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
            No kits match this filter yet
          </p>
          <p className="mt-1.5 max-w-md text-sm text-[#64748B] dark:text-neutral-400">
            Be the first to publish a sticker kit for this vibe, or use Brand
            Matcher to build one in seconds.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {activeTag && (
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                className="rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-[#0F172A] dark:text-white cursor-pointer"
              >
                Show All Kits
              </button>
            )}
            <button
              type="button"
              onClick={openBrandMatcher}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 cursor-pointer"
            >
              Try Brand Matcher
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {kits.map((kit) => {
            const isRemixed = remixedSlug === kit.slug;
            return (
              <article
                key={kit.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-xs hover:border-[#CBD5E1] dark:hover:border-neutral-700 transition-all"
              >
                {/* Sticker Thumbnail Stage */}
                <Link
                  href={`/kit/${kit.slug}`}
                  prefetch={true}
                  className="grid grid-cols-3 gap-3 border-b border-[#E4E7EC] dark:border-neutral-800/90 bg-[#F8FAFC] dark:bg-[#181818] p-5 sm:grid-cols-6"
                >
                  {kit.items.slice(0, 6).map((item, idx) => {
                    const def = STICKER_MAP.get(item.stickerId);
                    if (!def) return null;
                    return (
                      <div
                        key={`${item.stickerId}-${idx}`}
                        className="flex h-16 items-center justify-center rounded-xl bg-white/80 dark:bg-[#202020] p-1.5 border border-[#E4E7EC]/80 dark:border-neutral-800"
                      >
                        <StickerRenderer
                          sticker={def}
                          config={mergeWithDefaults(def, {
                            accentColor: item.color,
                            finish: item.finish,
                            peel: false,
                            trigger: 'paused',
                            size: 46,
                          })}
                        />
                      </div>
                    );
                  })}
                </Link>

                {/* Metadata & Actions */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/kit/${kit.slug}`}
                          prefetch={true}
                          className="font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                        >
                          {kit.title}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#64748B] dark:text-neutral-400">
                          by{' '}
                          <span className="font-medium text-[#334155] dark:text-neutral-300">
                            {kit.creatorName}
                          </span>{' '}
                          · {kit.items.length} stickers
                        </p>
                      </div>

                      {/* Palette Dots */}
                      {kit.palette.length > 0 && (
                        <div
                          className="flex items-center gap-1 shrink-0 pt-1"
                          aria-label="Kit color palette"
                        >
                          {kit.palette.slice(0, 4).map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              style={{ backgroundColor: hex }}
                              className="h-4 w-4 rounded-full border border-black/15 dark:border-white/20"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {kit.description && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400 line-clamp-2">
                        {kit.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] dark:border-neutral-800 pt-4">
                    <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-neutral-400">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{kit.remixCount}</span>
                      </span>
                      {kit.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#E2E8F0] dark:border-neutral-800 px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleQuickRemix(kit)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          isRemixed
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#242424]'
                        }`}
                      >
                        {isRemixed ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remixed to Pack</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remix</span>
                          </>
                        )}
                      </button>

                      <Link
                        href={`/kit/${kit.slug}`}
                        prefetch={true}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#111111] dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-neutral-950 hover:bg-[#262626] dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
                      >
                        <span>View Kit</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
