'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  Bookmark,
  Check,
  Copy,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { CopyFormat, StickerStat } from '@/lib/data-service';
import {
  FINISH_LABELS,
  mergeWithDefaults,
  type AnimationTrigger,
  type StickerConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import {
  generatePureSvg,
  getCachedStickerByteSize,
  peekCachedStickerByteSize,
} from '@/lib/stickers/code-generator';
import {
  filterAndSortStickers,
  findMatchedTag,
  parseFilterParams,
  serializeFilterParams,
  splitHighlightSegments,
  type CatalogFilterState,
} from '@/lib/stickers/search';
import {
  observeViewport,
  scheduleIdleTask,
  useInViewport,
} from '@/lib/viewport-observer';
import { playSuccessPop } from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';
import { RevealMoment } from './MotionPrimitives';
import {
  CatalogSearchFilter,
  type GridSurface,
} from './CatalogSearchFilter';

const INITIAL_BATCH_SIZE = 24;
const BATCH_INCREMENT = 24;

const INITIAL_FILTER_STATE: CatalogFilterState = {
  query: '',
  category: 'All',
  selectedTags: [],
  finish: 'all',
  motion: 'all',
  onlySaved: false,
  sortBy: 'featured',
};

interface CatalogSectionProps {
  stickers: StickerDefinition[];
  savedIds: string[];
  customConfigs: Record<string, StickerConfig>;
  stickerStats?: Record<string, StickerStat>;
  onSelectSticker: (sticker: StickerDefinition) => void;
  onToggleSave: (id: string) => void;
  onTrackCopy?: (stickerId: string, format: CopyFormat) => void;
  onOpenBrandMatcher?: () => void;
  variant?: 'section' | 'page';
  initialFilter?: Partial<CatalogFilterState>;
  syncUrl?: boolean;
}

const EMPTY_STATE_TAGS = ['code', 'launch', 'design', 'security'];

interface StickerCardProps {
  sticker: StickerDefinition;
  cardIndex: number;
  customConfig?: StickerConfig;
  globalTrigger: AnimationTrigger;
  surface: GridSurface;
  stageBgClass: string;
  isSaved: boolean;
  isCopied: boolean;
  query: string;
  selectedTags: string[];
  onSelectSticker: (sticker: StickerDefinition) => void;
  onToggleSave: (id: string) => void;
  onToggleTag: (tag: string) => void;
  onQuickCopySvg: (event: React.MouseEvent, sticker: StickerDefinition) => void;
}

const StickerCard = React.memo(function StickerCard({
  sticker,
  cardIndex,
  customConfig,
  globalTrigger,
  surface,
  stageBgClass,
  isSaved,
  isCopied,
  query,
  selectedTags,
  onSelectSticker,
  onToggleSave,
  onToggleTag,
  onQuickCopySvg,
}: StickerCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInViewport(cardRef, {
    rootMargin: '280px 0px',
    initialInView: cardIndex < 12,
  });

  const baseCfg = useMemo(
    () => mergeWithDefaults(sticker, customConfig),
    [sticker, customConfig]
  );

  const renderCfg = useMemo<StickerConfig>(
    () => ({
      ...baseCfg,
      size: 86,
      trigger: globalTrigger,
    }),
    [baseCfg, globalTrigger]
  );

  const cachedByteSize = peekCachedStickerByteSize(sticker, baseCfg);
  const [idleByteSize, setIdleByteSize] = useState<string | null>(null);
  const byteLabel = cachedByteSize ?? idleByteSize;

  useEffect(() => {
    if (!inView || cachedByteSize !== null) return;
    return scheduleIdleTask(() => {
      setIdleByteSize(getCachedStickerByteSize(sticker, baseCfg));
    }, 500);
  }, [inView, cachedByteSize, sticker, baseCfg]);

  const matchedTag = useMemo(
    () => findMatchedTag(sticker, query, selectedTags),
    [sticker, query, selectedTags]
  );

  const titleSegments = useMemo(
    () => splitHighlightSegments(sticker.name, query),
    [sticker.name, query]
  );

  return (
    <article
      ref={cardRef}
      onClick={() => onSelectSticker(sticker)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectSticker(sticker);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Customize and copy ${sticker.name} sticker`}
      className="sticker-card-cv group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] transition-all duration-150 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_14px_34px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] cursor-pointer"
    >
      {/* Visual Sticker Stage: Slightly lifted charcoal tile in dark mode */}
      <div
        className={`relative flex h-44 items-center justify-center border-b border-[#E4E7EC] dark:border-neutral-800/90 transition-colors ${stageBgClass}`}
      >
        <div className="transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-105">
          <StickerRenderer
            sticker={sticker}
            config={renderCfg}
            isOffscreen={!inView}
          />
        </div>

        {/* Top-right Bookmark Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(sticker.id);
          }}
          aria-label={
            isSaved
              ? `Remove ${sticker.name} from Saved Pack`
              : `Save ${sticker.name} to Saved Pack`
          }
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            isSaved
              ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB] dark:bg-[#3B82F6] text-white'
              : surface === 'dark'
                ? 'border-neutral-700 bg-[#121212]/90 text-neutral-300 hover:border-neutral-500 hover:text-white'
                : 'border-[#E2E8F0] dark:border-neutral-700 bg-white/90 dark:bg-[#121212]/90 text-[#64748B] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-500 hover:text-[#0F172A] dark:hover:text-white'
          }`}
        >
          <Bookmark
            className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Clean Metadata & Action Footer */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-neutral-100 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
            {titleSegments.map((seg, idx) =>
              seg.match ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-[#2563EB]/12 dark:bg-[#3B82F6]/25 px-0.5 text-[#1D4ED8] dark:text-[#93C5FD]"
                >
                  {seg.text}
                </mark>
              ) : (
                <React.Fragment key={idx}>{seg.text}</React.Fragment>
              )
            )}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B] dark:text-neutral-400 tabular-nums">
            <span className="shrink-0">{FINISH_LABELS[baseCfg.finish]}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{sticker.motionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono shrink-0 min-w-[3.4ch]">
              {byteLabel ?? '—'}
            </span>
          </p>
          {matchedTag && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleTag(matchedTag);
              }}
              title={`Filter by #${matchedTag}`}
              className="mt-1.5 inline-flex items-center font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 cursor-pointer"
            >
              #{matchedTag}
            </button>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#F1F5F9] dark:border-neutral-800/80">
          <button
            type="button"
            onClick={(e) => onQuickCopySvg(e, sticker)}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isCopied
                ? 'bg-[#059669]/15 text-[#059669] dark:text-emerald-400'
                : 'bg-[#F1F5F9] dark:bg-[#1D1D1D] text-[#0F172A] dark:text-neutral-200 hover:bg-[#E2E8F0] dark:hover:bg-[#282828]'
            }`}
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied SVG</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy SVG</span>
              </>
            )}
          </button>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Customize</span>
          </span>
        </div>
      </div>
    </article>
  );
});

const subscribePopstate = (callback: () => void) => {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
};

export function CatalogSection({
  stickers,
  savedIds,
  customConfigs,
  stickerStats,
  onSelectSticker,
  onToggleSave,
  onTrackCopy,
  onOpenBrandMatcher,
  variant = 'section',
  initialFilter,
  syncUrl = false,
}: CatalogSectionProps) {
  const isPage = variant === 'page';
  const rawUrlSearch = useSyncExternalStore(
    subscribePopstate,
    () => (syncUrl ? window.location.search : ''),
    () => ''
  );

  const urlFilter = useMemo<CatalogFilterState>(() => {
    const base: CatalogFilterState = {
      ...INITIAL_FILTER_STATE,
      ...initialFilter,
    };
    if (!syncUrl || !rawUrlSearch) return base;
    return {
      ...base,
      ...parseFilterParams(new URLSearchParams(rawUrlSearch)),
    };
  }, [initialFilter, syncUrl, rawUrlSearch]);

  const [userFilter, setUserFilter] = useState<CatalogFilterState | null>(null);
  const filterState = userFilter ?? urlFilter;

  const [surface, setSurface] = useState<GridSurface>('auto');
  const [globalTrigger, setGlobalTrigger] = useState<AnimationTrigger>('hover');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const serializedQuery = useMemo(
    () => (userFilter ? serializeFilterParams(userFilter) : null),
    [userFilter]
  );

  // Keep /stickerbook URL query parameters cleanly synced for sharing & reload persistence
  useEffect(() => {
    if (!syncUrl || serializedQuery === null || typeof window === 'undefined') {
      return;
    }
    const nextUrl = serializedQuery
      ? `${window.location.pathname}?${serializedQuery}`
      : window.location.pathname;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [syncUrl, serializedQuery]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const copyCounts = useMemo(() => {
    if (!stickerStats) return undefined;
    const out: Record<string, number> = {};
    for (const [id, stat] of Object.entries(stickerStats)) {
      out[id] = stat.totalCopies;
    }
    return out;
  }, [stickerStats]);

  const filteredStickers = useMemo(
    () =>
      filterAndSortStickers(
        stickers,
        filterState,
        savedIds,
        customConfigs,
        copyCounts
      ),
    [stickers, filterState, savedIds, customConfigs, copyCounts]
  );

  // Progressive auto-load window: mounts 24 stickers immediately and expands seamlessly on scroll
  const filterWindowKey = `${filterState.query}|${filterState.category}|${filterState.selectedTags.join(',')}|${filterState.finish}|${filterState.motion}|${filterState.onlySaved ? 1 : 0}|${filterState.sortBy}|${stickers.length}`;
  const [batchState, setBatchState] = useState<{ key: string; count: number }>(
    () => ({ key: filterWindowKey, count: INITIAL_BATCH_SIZE })
  );
  const visibleCount =
    batchState.key === filterWindowKey ? batchState.count : INITIAL_BATCH_SIZE;
  const hasMoreStickers = visibleCount < filteredStickers.length;
  const visibleStickers = useMemo(
    () => filteredStickers.slice(0, visibleCount),
    [filteredStickers, visibleCount]
  );

  const loadMoreSentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMoreStickers) return;
    const sentinel = loadMoreSentinelRef.current;
    if (!sentinel) return;
    return observeViewport(
      sentinel,
      (isIntersecting) => {
        if (!isIntersecting) return;
        setBatchState((prev) => {
          const base =
            prev.key === filterWindowKey ? prev.count : INITIAL_BATCH_SIZE;
          return {
            key: filterWindowKey,
            count: Math.min(base + BATCH_INCREMENT, filteredStickers.length),
          };
        });
      },
      { rootMargin: '420px 0px' }
    );
  }, [hasMoreStickers, filterWindowKey, filteredStickers.length]);

  const handleChangeFilter = useCallback(
    (patch: Partial<CatalogFilterState>) => {
      setUserFilter((prev) => ({ ...(prev ?? urlFilter), ...patch }));
    },
    [urlFilter]
  );

  const handleToggleTag = useCallback(
    (tag: string) => {
      const normalized = tag.toLowerCase();
      setUserFilter((prev) => {
        const current = prev ?? urlFilter;
        return {
          ...current,
          selectedTags: current.selectedTags.includes(normalized)
            ? current.selectedTags.filter((t) => t !== normalized)
            : [...current.selectedTags, normalized],
        };
      });
    },
    [urlFilter]
  );

  const handleQuickCopySvg = useCallback(
    async (event: React.MouseEvent, sticker: StickerDefinition) => {
      event.stopPropagation();
      const cfg = mergeWithDefaults(sticker, customConfigs[sticker.id]);
      const svg = generatePureSvg(sticker, { ...cfg, trigger: globalTrigger });
      try {
        await navigator.clipboard.writeText(svg);
        setCopiedId(sticker.id);
        playSuccessPop();
        onTrackCopy?.(sticker.id, 'svg');
        window.setTimeout(() => {
          setCopiedId((prev) => (prev === sticker.id ? null : prev));
        }, 1800);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = svg;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopiedId(sticker.id);
        playSuccessPop();
        onTrackCopy?.(sticker.id, 'svg');
        window.setTimeout(() => {
          setCopiedId((prev) => (prev === sticker.id ? null : prev));
        }, 1800);
      }
    },
    [customConfigs, globalTrigger, onTrackCopy]
  );

  const resetFilters = useCallback(() => {
    setUserFilter(INITIAL_FILTER_STATE);
  }, []);

  const stageBgClass =
    surface === 'dark'
      ? 'bg-[#1B1B1B]'
      : surface === 'light'
        ? 'bg-[#F8FAFC]'
        : surface === 'grid'
          ? 'bg-architectural-grid-adaptive'
          : 'bg-[#F8FAFC] dark:bg-[#1B1B1B]';

  return (
    <section
      id="catalog"
      className={`${
        isPage
          ? 'bg-transparent pt-8 pb-16 lg:pt-10 lg:pb-20'
          : 'bg-transparent py-16 lg:py-20'
      } transition-colors`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Page Header or Landing Section Header */}
        {isPage ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
                Stickerbook
              </h1>
              <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                Click any sticker to customize finishes and copy React, SVG, or
                CSS code.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {onOpenBrandMatcher && (
                <button
                  type="button"
                  onClick={onOpenBrandMatcher}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#1E1E1E] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>Brand Matcher</span>
                </button>
              )}
              <p className="text-xs font-mono tabular-nums text-[#64748B] dark:text-neutral-500 whitespace-nowrap shrink-0">
                {filteredStickers.length} of {stickers.length} specimens
              </p>
            </div>
          </div>
        ) : (
          <RevealMoment className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
                Sticker Catalog
              </h2>
              <p className="mt-2 text-base text-[#475569] dark:text-neutral-400">
                Every sticker renders layered vector geometry and exports with
                zero runtime dependencies.
              </p>
            </div>
            <p className="text-sm font-mono tabular-nums text-[#64748B] dark:text-neutral-400">
              Showing {filteredStickers.length} of {stickers.length} stickers
            </p>
          </RevealMoment>
        )}

        {/* Robust Search, Autocomplete, Category, Tag & Finish Filter Bar */}
        <CatalogSearchFilter
          stickers={stickers}
          savedIds={savedIds}
          customConfigs={customConfigs}
          filterState={filterState}
          surface={surface}
          globalTrigger={globalTrigger}
          matchCount={filteredStickers.length}
          onChangeFilter={handleChangeFilter}
          onToggleTag={handleToggleTag}
          onResetFilters={resetFilters}
          onChangeSurface={setSurface}
          onChangeTrigger={setGlobalTrigger}
        />

        {/* Sticker Grid or Empty State */}
        {filteredStickers.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#121212] px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
              No matching stickers found
            </p>
            <p className="mt-1.5 max-w-md text-sm text-[#64748B] dark:text-neutral-400">
              {filterState.onlySaved && savedIds.length === 0
                ? 'You have not bookmarked any stickers yet. Click the bookmark icon on any card to build your pack.'
                : 'Try removing a tag or finish filter, adjusting your search keywords, or switching back to all categories.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#64748B] dark:text-neutral-500">
              <span>Or try a tag:</span>
              {EMPTY_STATE_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    setUserFilter({
                      ...INITIAL_FILTER_STATE,
                      selectedTags: [tag],
                    })
                  }
                  className="rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#181818] px-2 py-0.5 font-medium text-[#334155] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleStickers.map((sticker, idx) => (
                <StickerCard
                  key={sticker.id}
                  sticker={sticker}
                  cardIndex={idx}
                  customConfig={customConfigs[sticker.id]}
                  globalTrigger={globalTrigger}
                  surface={surface}
                  stageBgClass={stageBgClass}
                  isSaved={savedSet.has(sticker.id)}
                  isCopied={copiedId === sticker.id}
                  query={filterState.query}
                  selectedTags={filterState.selectedTags}
                  onSelectSticker={onSelectSticker}
                  onToggleSave={onToggleSave}
                  onToggleTag={handleToggleTag}
                  onQuickCopySvg={handleQuickCopySvg}
                />
              ))}
            </div>
            {hasMoreStickers && (
              <div
                ref={loadMoreSentinelRef}
                aria-hidden="true"
                className="h-4 w-full"
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
