import {
  FINISH_LABELS,
  mergeWithDefaults,
  STICKER_CATEGORIES,
  type StickerCategory,
  type StickerConfig,
  type StickerDefinition,
  type StickerFinish,
} from './types';

export type CatalogSortOption = 'featured' | 'trending' | 'name-asc' | 'name-desc';
export type CatalogMotionFilter = 'all' | 'animated' | 'static';

export interface CatalogFilterState {
  query: string;
  category: StickerCategory | 'All';
  selectedTags: string[];
  finish: StickerFinish | 'all';
  motion: CatalogMotionFilter;
  onlySaved: boolean;
  sortBy: CatalogSortOption;
}

export interface TagFacet {
  tag: string;
  count: number;
}

export interface SearchSuggestion {
  type: 'sticker' | 'tag' | 'category';
  label: string;
  value: string;
  meta: string;
}

function normalizeToken(raw: string): string {
  return raw.trim().toLowerCase().replace(/^#+/, '');
}

export function tokenizeQuery(query: string): string[] {
  return query
    .split(/\s+/)
    .map(normalizeToken)
    .filter((token) => token.length > 0);
}

/**
 * Scores a sticker against tokenized search input across name, tags, category,
 * motion, finish, use case, and description. Returns 0 when not all tokens match.
 */
export function scoreStickerMatch(
  sticker: StickerDefinition,
  effectiveFinish: StickerFinish,
  tokens: string[]
): number {
  if (tokens.length === 0) return 1;

  const nameLower = sticker.name.toLowerCase();
  const categoryLower = sticker.category.toLowerCase();
  const motionLower = sticker.motionLabel.toLowerCase();
  const descLower = sticker.description.toLowerCase();
  const useCaseLower = sticker.useCase.toLowerCase();
  const finishLower = FINISH_LABELS[effectiveFinish].toLowerCase();
  const tagsLower = sticker.tags.map((t) => t.toLowerCase());

  let totalScore = 0;

  for (const token of tokens) {
    let tokenScore = 0;

    if (nameLower === token) {
      tokenScore = Math.max(tokenScore, 120);
    } else if (nameLower.startsWith(token)) {
      tokenScore = Math.max(tokenScore, 95);
    } else if (nameLower.includes(token)) {
      tokenScore = Math.max(tokenScore, 75);
    }

    for (const tag of tagsLower) {
      if (tag === token) {
        tokenScore = Math.max(tokenScore, 90);
      } else if (tag.startsWith(token)) {
        tokenScore = Math.max(tokenScore, 70);
      } else if (tag.includes(token)) {
        tokenScore = Math.max(tokenScore, 55);
      }
    }

    if (categoryLower.includes(token)) {
      tokenScore = Math.max(tokenScore, 50);
    }

    if (finishLower === token || effectiveFinish === token) {
      tokenScore = Math.max(tokenScore, 45);
    }

    if (motionLower.includes(token)) {
      tokenScore = Math.max(tokenScore, 40);
    }

    if (
      (token === 'static' && sticker.isStatic) ||
      (token === 'animated' && !sticker.isStatic)
    ) {
      tokenScore = Math.max(tokenScore, 65);
    }

    if (useCaseLower.includes(token) || descLower.includes(token)) {
      tokenScore = Math.max(tokenScore, 25);
    }

    if (tokenScore === 0) {
      return 0;
    }

    totalScore += tokenScore;
  }

  return totalScore;
}

export function filterAndSortStickers(
  stickers: StickerDefinition[],
  state: CatalogFilterState,
  savedIds: string[],
  customConfigs: Record<string, StickerConfig>,
  copyCounts?: Record<string, number>
): StickerDefinition[] {
  const tokens = tokenizeQuery(state.query);
  const scored: { sticker: StickerDefinition; score: number; index: number }[] =
    [];

  stickers.forEach((sticker, index) => {
    if (state.onlySaved && !savedIds.includes(sticker.id)) return;
    if (state.category !== 'All' && sticker.category !== state.category) return;
    if (state.motion === 'animated' && sticker.isStatic) return;
    if (state.motion === 'static' && !sticker.isStatic) return;

    const effectiveFinish = mergeWithDefaults(
      sticker,
      customConfigs[sticker.id]
    ).finish;

    if (state.finish !== 'all' && effectiveFinish !== state.finish) return;

    if (state.selectedTags.length > 0) {
      const stickerTagSet = new Set(sticker.tags.map((t) => t.toLowerCase()));
      const matchesAllTags = state.selectedTags.every((t) =>
        stickerTagSet.has(t.toLowerCase())
      );
      if (!matchesAllTags) return;
    }

    const score = scoreStickerMatch(sticker, effectiveFinish, tokens);
    if (score === 0) return;

    scored.push({ sticker, score, index });
  });

  scored.sort((a, b) => {
    if (state.sortBy === 'trending') {
      const copiesA = copyCounts?.[a.sticker.id] ?? 0;
      const copiesB = copyCounts?.[b.sticker.id] ?? 0;
      if (copiesB !== copiesA) return copiesB - copiesA;
      if (tokens.length > 0 && b.score !== a.score) return b.score - a.score;
      return a.index - b.index;
    }
    if (state.sortBy === 'name-asc') {
      return a.sticker.name.localeCompare(b.sticker.name);
    }
    if (state.sortBy === 'name-desc') {
      return b.sticker.name.localeCompare(a.sticker.name);
    }
    // Featured / relevance ordering
    if (tokens.length > 0 && b.score !== a.score) {
      return b.score - a.score;
    }
    return a.index - b.index;
  });

  return scored.map((entry) => entry.sticker);
}

/**
 * Computes live category counts under the active query, tags, finish, and saved filters
 * (excluding the category filter itself so users can preview every tab's match count).
 */
export function computeCategoryCounts(
  stickers: StickerDefinition[],
  state: CatalogFilterState,
  savedIds: string[],
  customConfigs: Record<string, StickerConfig>
): Record<StickerCategory | 'All', number> {
  const baseMatches = filterAndSortStickers(
    stickers,
    { ...state, category: 'All' },
    savedIds,
    customConfigs
  );

  const counts = {
    All: baseMatches.length,
  } as Record<StickerCategory | 'All', number>;

  for (const cat of STICKER_CATEGORIES) {
    counts[cat] = 0;
  }
  for (const sticker of baseMatches) {
    counts[sticker.category] = (counts[sticker.category] ?? 0) + 1;
  }

  return counts;
}

/**
 * Extracts ranked tag facets from the stickers matching current category/query/finish/saved
 * filters so users see popular tags with accurate counts.
 */
export function computeTagFacets(
  stickers: StickerDefinition[],
  state: CatalogFilterState,
  savedIds: string[],
  customConfigs: Record<string, StickerConfig>
): TagFacet[] {
  const contextualStickers = filterAndSortStickers(
    stickers,
    { ...state, selectedTags: [] },
    savedIds,
    customConfigs
  );

  const counts = new Map<string, number>();

  for (const sticker of contextualStickers) {
    for (const rawTag of sticker.tags) {
      const tag = rawTag.toLowerCase();
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  // Ensure any currently selected tag remains visible even if count drops to 0
  for (const selected of state.selectedTags) {
    const normalized = selected.toLowerCase();
    if (!counts.has(normalized)) {
      counts.set(normalized, 0);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => {
      const aSel = state.selectedTags.includes(a.tag) ? 1 : 0;
      const bSel = state.selectedTags.includes(b.tag) ? 1 : 0;
      if (bSel !== aSel) return bSel - aSel;
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    });
}

/**
 * Generates concise autocomplete suggestions for the search input across
 * matching categories, tags, and sticker names. When the query starts with "#",
 * prioritizes matching tags directly.
 */
export function buildSearchSuggestions(
  stickers: StickerDefinition[],
  query: string,
  allTagFacets: TagFacet[]
): SearchSuggestion[] {
  const trimmed = query.trim();
  const isHashQuery = trimmed.startsWith('#');
  const normalized = normalizeToken(trimmed);

  // Typing just "#" shows top tags immediately
  if (isHashQuery && !normalized) {
    return allTagFacets.slice(0, 7).map((facet) => ({
      type: 'tag',
      label: `#${facet.tag}`,
      value: facet.tag,
      meta: `Tag · ${facet.count}`,
    }));
  }

  if (!normalized) return [];

  const suggestions: SearchSuggestion[] = [];

  if (isHashQuery) {
    for (const facet of allTagFacets) {
      if (facet.tag.includes(normalized)) {
        suggestions.push({
          type: 'tag',
          label: `#${facet.tag}`,
          value: facet.tag,
          meta: `Tag · ${facet.count}`,
        });
      }
      if (suggestions.length >= 7) break;
    }
    return suggestions;
  }

  // Matching categories
  for (const cat of STICKER_CATEGORIES) {
    if (cat.toLowerCase().includes(normalized)) {
      const catCount = stickers.filter((s) => s.category === cat).length;
      suggestions.push({
        type: 'category',
        label: cat,
        value: cat,
        meta: `Category · ${catCount}`,
      });
    }
  }

  // Matching tags (top 4)
  let tagMatches = 0;
  for (const facet of allTagFacets) {
    if (facet.tag.includes(normalized) && tagMatches < 4) {
      suggestions.push({
        type: 'tag',
        label: `#${facet.tag}`,
        value: facet.tag,
        meta: `Tag · ${facet.count}`,
      });
      tagMatches += 1;
    }
  }

  // Matching sticker names (top 4)
  let stickerMatches = 0;
  for (const sticker of stickers) {
    if (
      sticker.name.toLowerCase().includes(normalized) &&
      stickerMatches < 4
    ) {
      suggestions.push({
        type: 'sticker',
        label: sticker.name,
        value: sticker.name,
        meta: sticker.category,
      });
      stickerMatches += 1;
    }
  }

  return suggestions.slice(0, 7);
}

/**
 * Splits a label into highlighted and non-highlighted segments for active search tokens.
 */
export function splitHighlightSegments(
  text: string,
  query: string
): { text: string; match: boolean }[] {
  const tokens = tokenizeQuery(query).filter((t) => t.length >= 2);
  if (tokens.length === 0) return [{ text, match: false }];

  const escaped = tokens
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex).filter((p) => p.length > 0);

  return parts.map((part) => ({
    text: part,
    match: tokens.some((t) => part.toLowerCase() === t),
  }));
}

/**
 * Finds the first sticker tag matching any active search token or selected tag,
 * so cards can surface why they matched without cluttering default states.
 */
export function findMatchedTag(
  sticker: StickerDefinition,
  query: string,
  selectedTags: string[]
): string | null {
  if (selectedTags.length > 0) {
    const matchedSelected = sticker.tags.find((tag) =>
      selectedTags.includes(tag.toLowerCase())
    );
    if (matchedSelected) return matchedSelected;
  }

  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return null;

  const matchedByQuery = sticker.tags.find((tag) => {
    const lower = tag.toLowerCase();
    return tokens.some((token) => lower.includes(token));
  });
  return matchedByQuery ?? null;
}

const VALID_FINISHES: ReadonlySet<string> = new Set(['flat', 'glossy', 'foil']);
const VALID_MOTIONS: ReadonlySet<string> = new Set(['animated', 'static']);
const VALID_SORTS: ReadonlySet<string> = new Set([
  'featured',
  'trending',
  'name-asc',
  'name-desc',
]);

export function parseFilterParams(
  params: URLSearchParams
): Partial<CatalogFilterState> {
  const patch: Partial<CatalogFilterState> = {};

  const q = params.get('q');
  if (q) patch.query = q;

  const category = params.get('category');
  if (
    category &&
    (STICKER_CATEGORIES as readonly string[]).includes(category)
  ) {
    patch.category = category as StickerCategory;
  }

  const tagsParam = params.get('tags') ?? params.get('tag');
  if (tagsParam) {
    const parsedTags = tagsParam
      .split(',')
      .map(normalizeToken)
      .filter((t) => t.length > 0);
    if (parsedTags.length > 0) {
      patch.selectedTags = Array.from(new Set(parsedTags));
    }
  }

  const finish = params.get('finish');
  if (finish === 'matte') {
    patch.finish = 'flat';
  } else if (finish && VALID_FINISHES.has(finish)) {
    patch.finish = finish as StickerFinish;
  }

  const motion = params.get('motion');
  if (motion && VALID_MOTIONS.has(motion)) {
    patch.motion = motion as CatalogMotionFilter;
  }

  const sort = params.get('sort');
  if (sort && VALID_SORTS.has(sort)) {
    patch.sortBy = sort as CatalogSortOption;
  }

  if (params.get('saved') === '1') {
    patch.onlySaved = true;
  }

  return patch;
}

export function serializeFilterParams(state: CatalogFilterState): string {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.category !== 'All') params.set('category', state.category);
  if (state.selectedTags.length > 0) {
    params.set('tags', state.selectedTags.join(','));
  }
  if (state.finish !== 'all') params.set('finish', state.finish);
  if (state.motion !== 'all') params.set('motion', state.motion);
  if (state.sortBy !== 'featured') params.set('sort', state.sortBy);
  if (state.onlySaved) params.set('saved', '1');
  return params.toString();
}

