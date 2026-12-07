'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Hash,
  Layers,
  Monitor,
  Pause,
  Play,
  Pointer,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FINISH_LABELS,
  STICKER_CATEGORIES,
  type AnimationTrigger,
  type StickerCategory,
  type StickerConfig,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  buildSearchSuggestions,
  computeCategoryCounts,
  computeTagFacets,
  type CatalogFilterState,
  type CatalogMotionFilter,
  type CatalogSortOption,
  type SearchSuggestion,
} from '@/lib/stickers/search';

export type GridSurface = 'auto' | 'light' | 'dark' | 'grid';

interface CatalogSearchFilterProps {
  stickers: StickerDefinition[];
  savedIds: string[];
  customConfigs: Record<string, StickerConfig>;
  filterState: CatalogFilterState;
  surface: GridSurface;
  globalTrigger: AnimationTrigger;
  matchCount: number;
  onChangeFilter: (patch: Partial<CatalogFilterState>) => void;
  onToggleTag: (tag: string) => void;
  onResetFilters: () => void;
  onChangeSurface: (surface: GridSurface) => void;
  onChangeTrigger: (trigger: AnimationTrigger) => void;
}

type OpenMenu = 'filters' | 'display' | 'sort' | null;

const FINISH_OPTIONS: { id: StickerFinish | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'flat', label: 'Flat' },
  { id: 'glossy', label: 'Glossy' },
  { id: 'foil', label: 'Foil' },
];

const MOTION_OPTIONS: { id: CatalogMotionFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'animated', label: 'Animated' },
  { id: 'static', label: 'Static' },
];

const SURFACE_OPTIONS: { id: GridSurface; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'grid', label: 'Grid' },
];

const TRIGGER_OPTIONS: {
  id: AnimationTrigger;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'loop', label: 'Loop', Icon: Play },
  { id: 'hover', label: 'Hover', Icon: Pointer },
  { id: 'paused', label: 'Paused', Icon: Pause },
];

const SORT_OPTIONS: { id: CatalogSortOption; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'trending', label: 'Trending' },
  { id: 'name-asc', label: 'Name A–Z' },
  { id: 'name-desc', label: 'Name Z–A' },
];

const POPOVER_MOTION = {
  initial: { opacity: 0, y: 6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 4, scale: 0.98 },
  transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] as const },
};

export function CatalogSearchFilter({
  stickers,
  savedIds,
  customConfigs,
  filterState,
  surface,
  globalTrigger,
  matchCount,
  onChangeFilter,
  onToggleTag,
  onResetFilters,
  onChangeSurface,
  onChangeTrigger,
}: CatalogSearchFilterProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);

  const [isInputFocused, setIsInputFocused] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [tagSearch, setTagSearch] = useState('');
  const [tabScrollState, setTabScrollState] = useState({
    canLeft: false,
    canRight: false,
  });

  const updateTabScrollState = useCallback(() => {
    const el = tabListRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const canLeft = el.scrollLeft > 4;
    const canRight = maxScroll - el.scrollLeft > 4;
    setTabScrollState((prev) =>
      prev.canLeft === canLeft && prev.canRight === canRight
        ? prev
        : { canLeft, canRight }
    );
  }, []);

  useEffect(() => {
    const el = tabListRef.current;
    if (!el) return;
    updateTabScrollState();
    const observer = new ResizeObserver(updateTabScrollState);
    observer.observe(el);
    const handleWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', updateTabScrollState);
    return () => {
      observer.disconnect();
      el.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', updateTabScrollState);
    };
  }, [updateTabScrollState]);

  const scrollTabsBy = useCallback((delta: number) => {
    tabListRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  }, []);

  // Global "/" or Cmd/Ctrl+K shortcut to focus search & Escape to dismiss popovers
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openMenu) {
        setOpenMenu(null);
        return;
      }

      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      if (isCmdK) {
        e.preventDefault();
        setOpenMenu(null);
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);
      if (isEditable) return;

      e.preventDefault();
      setOpenMenu(null);
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [openMenu]);

  // Close search suggestions or control popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchBoxRef.current && !searchBoxRef.current.contains(target)) {
        setIsInputFocused(false);
      }
      if (controlsRef.current && !controlsRef.current.contains(target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categoryCounts = useMemo(
    () =>
      computeCategoryCounts(stickers, filterState, savedIds, customConfigs),
    [stickers, filterState, savedIds, customConfigs]
  );

  const tagFacets = useMemo(
    () => computeTagFacets(stickers, filterState, savedIds, customConfigs),
    [stickers, filterState, savedIds, customConfigs]
  );

  const allTagFacets = useMemo(
    () =>
      computeTagFacets(
        stickers,
        {
          query: '',
          category: 'All',
          selectedTags: [],
          finish: 'all',
          motion: 'all',
          onlySaved: false,
          sortBy: 'featured',
        },
        savedIds,
        customConfigs
      ),
    [stickers, savedIds, customConfigs]
  );

  const filteredPopoverTags = useMemo(() => {
    const needle = tagSearch.trim().toLowerCase().replace(/^#/, '');
    if (!needle) return tagFacets.slice(0, 24);
    return tagFacets
      .filter((item) => item.tag.includes(needle))
      .slice(0, 32);
  }, [tagFacets, tagSearch]);

  const suggestions = useMemo(
    () => buildSearchSuggestions(stickers, filterState.query, allTagFacets),
    [stickers, filterState.query, allTagFacets]
  );

  const showSuggestions =
    isInputFocused &&
    filterState.query.trim().length > 0 &&
    suggestions.length > 0;

  const showQuickDiscovery =
    isInputFocused &&
    filterState.query.trim().length === 0 &&
    allTagFacets.length > 0;

  const isSearchPopoverOpen = showSuggestions || showQuickDiscovery;

  const quickTags = useMemo(() => allTagFacets.slice(0, 10), [allTagFacets]);

  const clampedActiveIdx =
    activeSuggestionIdx >= suggestions.length ? -1 : activeSuggestionIdx;

  // Count of filters inside the "Filters" popover specifically
  const popoverFilterCount =
    (filterState.finish !== 'all' ? 1 : 0) +
    filterState.selectedTags.length +
    (filterState.onlySaved ? 1 : 0);

  // Whether Display settings differ from defaults
  const isCustomDisplay = surface !== 'auto' || globalTrigger !== 'hover';

  // Total active filters across search, category, motion, finish, tags, saved
  const totalActiveFilterCount =
    (filterState.query.trim() ? 1 : 0) +
    (filterState.category !== 'All' ? 1 : 0) +
    (filterState.motion !== 'all' ? 1 : 0) +
    popoverFilterCount;

  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.id === filterState.sortBy)?.label ??
    'Featured';

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setIsInputFocused(false);
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const applySuggestion = (suggestion: SearchSuggestion) => {
    if (suggestion.type === 'category') {
      onChangeFilter({
        category: suggestion.value as StickerCategory,
        query: '',
      });
    } else if (suggestion.type === 'tag') {
      if (!filterState.selectedTags.includes(suggestion.value)) {
        onToggleTag(suggestion.value);
      }
      onChangeFilter({ query: '' });
    } else {
      onChangeFilter({ query: suggestion.value });
    }
    setActiveSuggestionIdx(-1);
    setIsInputFocused(false);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      if (showSuggestions) {
        setIsInputFocused(false);
        setActiveSuggestionIdx(-1);
      } else if (filterState.query) {
        onChangeFilter({ query: '' });
      } else {
        inputRef.current?.blur();
      }
      return;
    }

    if (!showSuggestions) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestionIdx((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIdx((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === 'Enter' && clampedActiveIdx >= 0) {
      e.preventDefault();
      applySuggestion(suggestions[clampedActiveIdx]);
    }
  };

  return (
    <div className="mt-6 space-y-4">
      {/* Row 1: Single Clean Command Bar — Spacious Search + 3 Compact Dropdowns */}
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
        {/* Search Input with Live Autocomplete */}
        <div ref={searchBoxRef} className="relative flex-1 md:max-w-md lg:max-w-lg">
          <label htmlFor="sticker-search" className="sr-only">
            Search stickers by name, category, tag, or finish
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-neutral-500"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="sticker-search"
            type="text"
            role="combobox"
            aria-expanded={isSearchPopoverOpen}
            aria-controls="catalog-search-suggestions"
            aria-autocomplete="list"
            value={filterState.query}
            onFocus={() => {
              setOpenMenu(null);
              setIsInputFocused(true);
            }}
            onChange={(e) => {
              onChangeFilter({ query: e.target.value });
              setActiveSuggestionIdx(-1);
              setIsInputFocused(true);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search by keyword or #tag (e.g. rocket, #launch, foil)..."
            className="w-full rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#131313] py-2.5 pl-10 pr-16 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#161616] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 dark:focus:ring-[#3B82F6]/20 transition-all"
          />

          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1">
            {filterState.query ? (
              <button
                type="button"
                onClick={() => {
                  onChangeFilter({ query: '' });
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="rounded-md p-1 text-[#64748B] dark:text-neutral-400 hover:bg-[#E2E8F0]/70 dark:hover:bg-[#242424] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden sm:inline-flex h-5 items-center rounded border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#1C1C1C] px-1.5 font-mono text-[11px] font-medium text-[#64748B] dark:text-neutral-500"
              >
                /
              </kbd>
            )}
          </div>

          {/* Search Popover: Focus Quick Tags (empty) OR Live Autocomplete (typing) */}
          <AnimatePresence>
            {isSearchPopoverOpen && (
              <motion.div
                id="catalog-search-suggestions"
                role="listbox"
                aria-label={
                  showSuggestions ? 'Search suggestions' : 'Quick tag search'
                }
                {...POPOVER_MOTION}
                className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] shadow-xl shadow-slate-900/10 dark:shadow-black/70"
              >
                {showSuggestions ? (
                  <ul className="divide-y divide-[#F1F5F9] dark:divide-neutral-800/80 py-1">
                    {suggestions.map((item, idx) => {
                      const isHighlighted = idx === clampedActiveIdx;
                      return (
                        <li
                          key={`${item.type}-${item.value}`}
                          role="option"
                          aria-selected={isHighlighted}
                        >
                          <button
                            type="button"
                            onMouseEnter={() => setActiveSuggestionIdx(idx)}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              applySuggestion(item);
                            }}
                            className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                              isHighlighted
                                ? 'bg-[#F1F5F9] dark:bg-[#222222] text-[#0F172A] dark:text-white'
                                : 'text-[#334155] dark:text-neutral-200 hover:bg-[#F8FAFC] dark:hover:bg-[#1B1B1B]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              {item.type === 'tag' ? (
                                <Hash
                                  className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                                  aria-hidden="true"
                                />
                              ) : item.type === 'category' ? (
                                <Layers
                                  className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Sparkles
                                  className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-neutral-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[#64748B] dark:text-neutral-500 tabular-nums">
                              {item.meta}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                        Popular tags
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] dark:text-neutral-500">
                        Type # to search all tags
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quickTags.map(({ tag, count }) => {
                        const selected = filterState.selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              onToggleTag(tag);
                              setIsInputFocused(false);
                            }}
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/10 dark:bg-[#3B82F6]/20 text-[#1D4ED8] dark:text-[#60A5FA]'
                                : 'border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1A1A1A] text-[#475569] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white'
                            }`}
                          >
                            <span className="opacity-60">#</span>
                            <span>{tag}</span>
                            <span className="font-mono text-[10px] opacity-55 tabular-nums">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Controls: Motion Switcher + 3 Clean Popover Buttons (Filters · Display · Sort) */}
        <div
          ref={controlsRef}
          className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap"
        >
          {/* Animated / Static Quick Switcher */}
          <div
            role="group"
            aria-label="Filter by sticker style"
            className="inline-flex h-10 items-center rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#131313] p-1 shrink-0"
          >
            {MOTION_OPTIONS.map((opt) => {
              const active = filterState.motion === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeFilter({ motion: opt.id })}
                  className={`h-full rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                      : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* 1. Filters Popover (Finish, Saved, Searchable Tags) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu('filters')}
              aria-expanded={openMenu === 'filters'}
              aria-haspopup="dialog"
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openMenu === 'filters' || popoverFilterCount > 0
                  ? 'border-[#2563EB]/45 dark:border-[#3B82F6]/60 bg-[#2563EB]/[0.06] dark:bg-[#3B82F6]/15 text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#131313] text-[#334155] dark:text-neutral-200 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:bg-[#F8FAFC] dark:hover:bg-[#1A1A1A]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filter</span>
              {popoverFilterCount > 0 && (
                <span className="font-mono text-[11px] font-semibold tabular-nums">
                  ({popoverFilterCount})
                </span>
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-65 transition-transform duration-150 ${
                  openMenu === 'filters' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'filters' && (
                <motion.div
                  role="dialog"
                  aria-label="Filter stickers"
                  {...POPOVER_MOTION}
                  className="absolute left-0 sm:left-auto sm:right-0 top-full z-30 mt-2 w-[310px] sm:w-[350px] rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] p-4 shadow-xl shadow-slate-900/12 dark:shadow-black/75"
                >
                  {/* Physical Finish */}
                  <div>
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                      Physical Finish
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1">
                      {FINISH_OPTIONS.map((opt) => {
                        const active = filterState.finish === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onChangeFilter({ finish: opt.id })}
                            className={`rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                                : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Saved Collection Toggle */}
                  <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] dark:border-neutral-800/90 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          filterState.onlySaved
                            ? 'text-[#2563EB] dark:text-[#60A5FA] fill-current'
                            : 'text-[#64748B] dark:text-neutral-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#0F172A] dark:text-neutral-200 tabular-nums">
                        Saved stickers only ({savedIds.length})
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={filterState.onlySaved}
                      onClick={() =>
                        onChangeFilter({ onlySaved: !filterState.onlySaved })
                      }
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        filterState.onlySaved
                          ? 'bg-[#2563EB] dark:bg-white'
                          : 'bg-[#CBD5E1] dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full transition-transform ${
                          filterState.onlySaved
                            ? 'translate-x-4.5 bg-white dark:bg-neutral-950'
                            : 'translate-x-1 bg-white dark:bg-neutral-200'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Searchable Tags */}
                  <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] dark:border-neutral-800/90">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                        Tags
                      </p>
                      <span className="font-mono text-[11px] text-[#64748B] dark:text-neutral-500 tabular-nums">
                        {filterState.selectedTags.length > 0
                          ? `${filterState.selectedTags.length} selected`
                          : `${tagFacets.length} available`}
                      </span>
                    </div>

                    <div className="relative mt-2">
                      <Search
                        className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B] dark:text-neutral-500"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={tagSearch}
                        onChange={(e) => setTagSearch(e.target.value)}
                        placeholder="Find a tag (e.g. launch, code, moon)..."
                        className="w-full rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] py-1.5 pl-8 pr-7 text-xs text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:outline-none"
                      />
                      {tagSearch && (
                        <button
                          type="button"
                          onClick={() => setTagSearch('')}
                          aria-label="Clear tag filter"
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5 max-h-40 overflow-y-auto pr-1 flex flex-wrap gap-1.5">
                      {filteredPopoverTags.length === 0 ? (
                        <p className="py-2 text-xs text-[#64748B] dark:text-neutral-500">
                          No tags match &ldquo;{tagSearch}&rdquo;.
                        </p>
                      ) : (
                        filteredPopoverTags.map(({ tag, count }) => {
                          const selected =
                            filterState.selectedTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => onToggleTag(tag)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                selected
                                  ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/10 dark:bg-[#3B82F6]/20 text-[#1D4ED8] dark:text-[#60A5FA]'
                                  : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] text-[#475569] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white'
                              }`}
                            >
                              <span className="opacity-60">#</span>
                              <span>{tag}</span>
                              <span className="font-mono text-[10px] opacity-60 tabular-nums">
                                {count}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Popover Footer */}
                  <div className="mt-4 pt-3 border-t border-[#F1F5F9] dark:border-neutral-800/90 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={popoverFilterCount === 0}
                      onClick={() =>
                        onChangeFilter({
                          finish: 'all',
                          selectedTags: [],
                          onlySaved: false,
                        })
                      }
                      className="text-xs font-medium text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(null)}
                      className="rounded-lg bg-[#111111] dark:bg-white px-3 py-1.5 text-xs font-medium text-white dark:text-neutral-950 hover:bg-[#262626] dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Display Popover (Stage Surface + Global Motion Mode) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu('display')}
              aria-expanded={openMenu === 'display'}
              aria-haspopup="dialog"
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openMenu === 'display' || isCustomDisplay
                  ? 'border-[#2563EB]/45 dark:border-[#3B82F6]/60 bg-[#2563EB]/[0.06] dark:bg-[#3B82F6]/15 text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#131313] text-[#334155] dark:text-neutral-200 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:bg-[#F8FAFC] dark:hover:bg-[#1A1A1A]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Display</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-65 transition-transform duration-150 ${
                  openMenu === 'display' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'display' && (
                <motion.div
                  role="dialog"
                  aria-label="Stage display options"
                  {...POPOVER_MOTION}
                  className="absolute right-0 top-full z-30 mt-2 w-[272px] rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] p-4 shadow-xl shadow-slate-900/12 dark:shadow-black/75"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                      Card Stage Surface
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1">
                      {SURFACE_OPTIONS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onChangeSurface(item.id)}
                          className={`rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            surface === item.id
                              ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                              : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] dark:border-neutral-800/90">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                      Animation Playback
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1">
                      {TRIGGER_OPTIONS.map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onChangeTrigger(id)}
                          className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            globalTrigger === id
                              ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                              : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {isCustomDisplay && (
                    <div className="mt-3.5 pt-3 border-t border-[#F1F5F9] dark:border-neutral-800/90 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          onChangeSurface('auto');
                          onChangeTrigger('hover');
                        }}
                        className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 cursor-pointer"
                      >
                        Reset defaults
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Custom Sort Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu('sort')}
              aria-expanded={openMenu === 'sort'}
              aria-haspopup="listbox"
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openMenu === 'sort'
                  ? 'border-[#2563EB]/45 dark:border-[#3B82F6]/60 bg-[#2563EB]/[0.06] dark:bg-[#3B82F6]/15 text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#131313] text-[#334155] dark:text-neutral-200 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:bg-[#F8FAFC] dark:hover:bg-[#1A1A1A]'
              }`}
            >
              <ArrowUpDown className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              <span>{activeSortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-65 transition-transform duration-150 ${
                  openMenu === 'sort' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'sort' && (
                <motion.ul
                  role="listbox"
                  aria-label="Sort stickers"
                  {...POPOVER_MOTION}
                  className="absolute right-0 top-full z-30 mt-2 w-44 overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] p-1 shadow-xl shadow-slate-900/12 dark:shadow-black/75"
                >
                  {SORT_OPTIONS.map((opt) => {
                    const selected = filterState.sortBy === opt.id;
                    return (
                      <li
                        key={opt.id}
                        role="option"
                        aria-selected={selected}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onChangeFilter({ sortBy: opt.id });
                            setOpenMenu(null);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F1F5F9] dark:bg-[#222222] text-[#0F172A] dark:text-white'
                              : 'text-[#475569] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#1B1B1B] hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && (
                            <Check
                              className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Row 2: Scrollbar-Free Category Rail with Animated Edge Fades & Chevron Nudges */}
      <div className="relative border-b border-[#E4E7EC] dark:border-neutral-800/90">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Sticker categories"
          onScroll={updateTabScrollState}
          className="flex items-center gap-4 xl:gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mb-px"
        >
          {(['All', ...STICKER_CATEGORIES] as const).map((cat) => {
            const active = filterState.category === cat;
            const count = categoryCounts[cat] ?? 0;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={(e) => {
                  onChangeFilter({ category: cat });
                  e.currentTarget.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                }}
                className={`relative inline-flex items-center gap-1.5 pb-3 pt-1 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#0F172A] dark:text-white'
                    : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-neutral-200'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active
                      ? 'text-[#2563EB] dark:text-[#60A5FA]'
                      : 'text-[#94A3B8] dark:text-neutral-500'
                  }`}
                >
                  {count}
                </span>
                {active && (
                  <motion.span
                    layoutId="stickerbook-category-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#111111] dark:bg-white rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Left Animated Fade & Chevron Nudge */}
        <AnimatePresence>
          {tabScrollState.canLeft && (
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pb-2 pr-8 bg-gradient-to-r from-[#F8F9FA] via-[#F8F9FA]/95 to-transparent dark:from-[#090909] dark:via-[#090909]/95 dark:to-transparent"
            >
              <motion.button
                type="button"
                aria-label="Scroll categories left"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollTabsBy(-240)}
                className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#334155] dark:text-neutral-200 shadow-xs hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Animated Fade & Chevron Nudge */}
        <AnimatePresence>
          {tabScrollState.canRight && (
            <motion.div
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center justify-end pb-2 pl-8 bg-gradient-to-l from-[#F8F9FA] via-[#F8F9FA]/95 to-transparent dark:from-[#090909] dark:via-[#090909]/95 dark:to-transparent"
            >
              <motion.button
                type="button"
                aria-label="Scroll categories right"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollTabsBy(240)}
                className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#334155] dark:text-neutral-200 shadow-xs hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Conditional Active Filter Strip (appears ONLY when filters are active) */}
      <AnimatePresence>
        {totalActiveFilterCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="flex flex-wrap items-center justify-between gap-3 text-xs pt-0.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[#64748B] dark:text-neutral-400 tabular-nums">
                {matchCount} {matchCount === 1 ? 'match' : 'matches'}
              </span>
              <span
                aria-hidden="true"
                className="text-[#CBD5E1] dark:text-neutral-700"
              >
                ·
              </span>

              {filterState.query.trim() && (
                <button
                  type="button"
                  onClick={() => onChangeFilter({ query: '' })}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#161616] px-2 py-0.5 font-medium text-[#0F172A] dark:text-neutral-200 hover:border-[#CBD5E1] dark:hover:border-neutral-700 cursor-pointer"
                >
                  <span>&ldquo;{filterState.query.trim()}&rdquo;</span>
                  <X className="h-3 w-3 opacity-65" aria-hidden="true" />
                </button>
              )}

              {filterState.category !== 'All' && (
                <button
                  type="button"
                  onClick={() => onChangeFilter({ category: 'All' })}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#161616] px-2 py-0.5 font-medium text-[#0F172A] dark:text-neutral-200 hover:border-[#CBD5E1] dark:hover:border-neutral-700 cursor-pointer"
                >
                  <span>{filterState.category}</span>
                  <X className="h-3 w-3 opacity-65" aria-hidden="true" />
                </button>
              )}

              {filterState.motion !== 'all' && (
                <button
                  type="button"
                  onClick={() => onChangeFilter({ motion: 'all' })}
                  className="inline-flex items-center gap-1 rounded-md border border-[#2563EB]/35 dark:border-[#3B82F6]/45 bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 px-2 py-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer"
                >
                  <span>
                    {filterState.motion === 'animated'
                      ? 'Animated only'
                      : 'Static only'}
                  </span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}

              {filterState.finish !== 'all' && (
                <button
                  type="button"
                  onClick={() => onChangeFilter({ finish: 'all' })}
                  className="inline-flex items-center gap-1 rounded-md border border-[#2563EB]/35 dark:border-[#3B82F6]/45 bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 px-2 py-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer"
                >
                  <span>{FINISH_LABELS[filterState.finish]}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}

              {filterState.selectedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#2563EB]/35 dark:border-[#3B82F6]/45 bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 px-2 py-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer"
                >
                  <span>#{tag}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}

              {filterState.onlySaved && (
                <button
                  type="button"
                  onClick={() => onChangeFilter({ onlySaved: false })}
                  className="inline-flex items-center gap-1 rounded-md border border-[#2563EB]/35 dark:border-[#3B82F6]/45 bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 px-2 py-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer"
                >
                  <span>Saved only</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear all</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
