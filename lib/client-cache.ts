import type {
  AuthUser,
  StickerCanvas,
  StickerKit,
  StickerStat,
} from './data-service';
import type { UserProfile } from './profile-service';

export type AuthCacheMode = 'amplify' | 'local';

// 5-minute stale-while-revalidate window for Amplify auth & cached workspace data
export const AUTH_CACHE_TTL_MS = 5 * 60 * 1000;
export const USER_DATA_CACHE_TTL_MS = 5 * 60 * 1000;
export const PUBLIC_DATA_CACHE_TTL_MS = 5 * 60 * 1000;

export const AUTH_CACHE_KEY = 'stickerui:cache:auth:v1';
export const PROFILE_CACHE_KEY = 'stickerui:cache:profile:v1';
export const MY_KITS_CACHE_KEY = 'stickerui:cache:my-kits:v1';
export const MY_CANVASES_CACHE_KEY = 'stickerui:cache:my-canvases:v1';
export const PUBLIC_KITS_CACHE_KEY = 'stickerui:cache:public-kits:v1';
export const STICKER_STATS_CACHE_KEY = 'stickerui:cache:sticker-stats:v1';

export const USER_CACHE_KEYS = [
  AUTH_CACHE_KEY,
  PROFILE_CACHE_KEY,
  MY_KITS_CACHE_KEY,
  MY_CANVASES_CACHE_KEY,
] as const;

export interface CachedAuthRecord {
  user: AuthUser | null;
  verifiedAt: number;
  mode: AuthCacheMode;
}

export interface OwnerScopedCacheRecord<T> {
  ownerId: string;
  data: T;
  cachedAt: number;
}

export interface PublicCacheRecord<T> {
  data: T;
  cachedAt: number;
}

// In-memory mirrors for zero-parse reads during client-side route transitions
let memoryAuth: CachedAuthRecord | null | undefined;
let memoryProfile: OwnerScopedCacheRecord<UserProfile | null> | null | undefined;
let memoryMyKits: OwnerScopedCacheRecord<StickerKit[]> | null | undefined;
let memoryMyCanvases: OwnerScopedCacheRecord<StickerCanvas[]> | null | undefined;
let memoryPublicKits: PublicCacheRecord<StickerKit[]> | null | undefined;
let memoryStickerStats:
  | PublicCacheRecord<Record<string, StickerStat>>
  | null
  | undefined;

// Generation counter prevents pre-sign-out in-flight fetches from repopulating caches
let cacheGeneration = 0;

// Single-flight deduplication map so concurrent idle prefetch + navigation share one request
const inFlightRequests = new Map<string, Promise<unknown>>();

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

function readStorageJson<T>(key: string): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeStorageJson(key: string, value: unknown): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or privacy sandbox storage errors
  }
}

function removeStorageKey(key: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage cleanup errors
  }
}

export function getCacheGeneration(): number {
  return cacheGeneration;
}

export function isCacheFresh(timestamp: number, ttlMs: number): boolean {
  return (
    typeof timestamp === 'number' &&
    Number.isFinite(timestamp) &&
    Date.now() - timestamp < ttlMs
  );
}

export function dedupeInFlight<T>(
  key: string,
  fetcher: () => Promise<T>
): Promise<T> {
  const existing = inFlightRequests.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const promise = fetcher().finally(() => {
    if (inFlightRequests.get(key) === promise) {
      inFlightRequests.delete(key);
    }
  });

  inFlightRequests.set(key, promise);
  return promise;
}

// ---------------- Auth Session Display Cache ----------------
// Stores only non-sensitive display metadata (id, email, name) — never credentials or raw tokens.

export function readCachedAuth(mode: AuthCacheMode): CachedAuthRecord | null {
  if (!isBrowser()) return null;

  if (memoryAuth !== undefined) {
    if (memoryAuth && memoryAuth.mode === mode) return memoryAuth;
    return null;
  }

  const parsed = readStorageJson<CachedAuthRecord>(AUTH_CACHE_KEY);
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    parsed.mode !== mode ||
    typeof parsed.verifiedAt !== 'number'
  ) {
    memoryAuth = null;
    return null;
  }

  if (parsed.user !== null) {
    if (
      typeof parsed.user !== 'object' ||
      typeof parsed.user.id !== 'string' ||
      !parsed.user.id
    ) {
      memoryAuth = null;
      return null;
    }
  }

  memoryAuth = {
    user: parsed.user
      ? {
          id: String(parsed.user.id),
          email: String(parsed.user.email || ''),
          name: String(parsed.user.name || 'Creator'),
        }
      : null,
    verifiedAt: parsed.verifiedAt,
    mode,
  };
  return memoryAuth;
}

export function writeCachedAuth(
  user: AuthUser | null,
  mode: AuthCacheMode,
  expectedGeneration?: number
): void {
  if (
    expectedGeneration !== undefined &&
    expectedGeneration !== cacheGeneration
  ) {
    return;
  }

  const record: CachedAuthRecord = {
    user: user
      ? {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      : null,
    verifiedAt: Date.now(),
    mode,
  };
  memoryAuth = record;
  writeStorageJson(AUTH_CACHE_KEY, record);
}

export function invalidateAuthMemoryMirror(): void {
  memoryAuth = undefined;
}

// ---------------- Owner-Scoped Profile Cache ----------------

export function readCachedProfile(
  ownerId: string
): OwnerScopedCacheRecord<UserProfile | null> | null {
  if (!isBrowser() || !ownerId) return null;

  if (memoryProfile !== undefined) {
    return memoryProfile && memoryProfile.ownerId === ownerId
      ? memoryProfile
      : null;
  }

  const parsed =
    readStorageJson<OwnerScopedCacheRecord<UserProfile | null>>(
      PROFILE_CACHE_KEY
    );
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    typeof parsed.ownerId !== 'string' ||
    typeof parsed.cachedAt !== 'number'
  ) {
    memoryProfile = null;
    return null;
  }

  memoryProfile = parsed;
  return parsed.ownerId === ownerId ? parsed : null;
}

export function writeCachedProfile(
  ownerId: string,
  profile: UserProfile | null,
  expectedGeneration?: number
): void {
  if (!ownerId) return;
  if (
    expectedGeneration !== undefined &&
    expectedGeneration !== cacheGeneration
  ) {
    return;
  }
  const record: OwnerScopedCacheRecord<UserProfile | null> = {
    ownerId,
    data: profile,
    cachedAt: Date.now(),
  };
  memoryProfile = record;
  writeStorageJson(PROFILE_CACHE_KEY, record);
}

// ---------------- Owner-Scoped Kits Cache ----------------

export function readCachedMyKits(
  ownerId: string
): OwnerScopedCacheRecord<StickerKit[]> | null {
  if (!isBrowser() || !ownerId) return null;

  if (memoryMyKits !== undefined) {
    return memoryMyKits && memoryMyKits.ownerId === ownerId
      ? memoryMyKits
      : null;
  }

  const parsed =
    readStorageJson<OwnerScopedCacheRecord<StickerKit[]>>(MY_KITS_CACHE_KEY);
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    typeof parsed.ownerId !== 'string' ||
    !Array.isArray(parsed.data) ||
    typeof parsed.cachedAt !== 'number'
  ) {
    memoryMyKits = null;
    return null;
  }

  memoryMyKits = parsed;
  return parsed.ownerId === ownerId ? parsed : null;
}

export function writeCachedMyKits(
  ownerId: string,
  kits: StickerKit[],
  expectedGeneration?: number
): void {
  if (!ownerId) return;
  if (
    expectedGeneration !== undefined &&
    expectedGeneration !== cacheGeneration
  ) {
    return;
  }
  const record: OwnerScopedCacheRecord<StickerKit[]> = {
    ownerId,
    data: kits,
    cachedAt: Date.now(),
  };
  memoryMyKits = record;
  writeStorageJson(MY_KITS_CACHE_KEY, record);
}

// ---------------- Owner-Scoped Canvases Cache ----------------

export function readCachedMyCanvases(
  ownerId: string
): OwnerScopedCacheRecord<StickerCanvas[]> | null {
  if (!isBrowser() || !ownerId) return null;

  if (memoryMyCanvases !== undefined) {
    return memoryMyCanvases && memoryMyCanvases.ownerId === ownerId
      ? memoryMyCanvases
      : null;
  }

  const parsed = readStorageJson<OwnerScopedCacheRecord<StickerCanvas[]>>(
    MY_CANVASES_CACHE_KEY
  );
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    typeof parsed.ownerId !== 'string' ||
    !Array.isArray(parsed.data) ||
    typeof parsed.cachedAt !== 'number'
  ) {
    memoryMyCanvases = null;
    return null;
  }

  memoryMyCanvases = parsed;
  return parsed.ownerId === ownerId ? parsed : null;
}

export function writeCachedMyCanvases(
  ownerId: string,
  canvases: StickerCanvas[],
  expectedGeneration?: number
): void {
  if (!ownerId) return;
  if (
    expectedGeneration !== undefined &&
    expectedGeneration !== cacheGeneration
  ) {
    return;
  }
  const record: OwnerScopedCacheRecord<StickerCanvas[]> = {
    ownerId,
    data: canvases,
    cachedAt: Date.now(),
  };
  memoryMyCanvases = record;
  writeStorageJson(MY_CANVASES_CACHE_KEY, record);
}

// ---------------- Public Community & Stats Cache ----------------

export function readCachedPublicKits(): PublicCacheRecord<StickerKit[]> | null {
  if (!isBrowser()) return null;

  if (memoryPublicKits !== undefined) {
    return memoryPublicKits;
  }

  const parsed = readStorageJson<PublicCacheRecord<StickerKit[]>>(
    PUBLIC_KITS_CACHE_KEY
  );
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    !Array.isArray(parsed.data) ||
    typeof parsed.cachedAt !== 'number'
  ) {
    memoryPublicKits = null;
    return null;
  }

  memoryPublicKits = parsed;
  return parsed;
}

export function writeCachedPublicKits(kits: StickerKit[]): void {
  const record: PublicCacheRecord<StickerKit[]> = {
    data: kits,
    cachedAt: Date.now(),
  };
  memoryPublicKits = record;
  writeStorageJson(PUBLIC_KITS_CACHE_KEY, record);
}

export function invalidatePublicKitsCache(): void {
  memoryPublicKits = null;
  removeStorageKey(PUBLIC_KITS_CACHE_KEY);
}

export function readCachedStickerStats(): PublicCacheRecord<
  Record<string, StickerStat>
> | null {
  if (!isBrowser()) return null;

  if (memoryStickerStats !== undefined) {
    return memoryStickerStats;
  }

  const parsed = readStorageJson<
    PublicCacheRecord<Record<string, StickerStat>>
  >(STICKER_STATS_CACHE_KEY);
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    !parsed.data ||
    typeof parsed.data !== 'object' ||
    typeof parsed.cachedAt !== 'number'
  ) {
    memoryStickerStats = null;
    return null;
  }

  memoryStickerStats = parsed;
  return parsed;
}

export function writeCachedStickerStats(
  stats: Record<string, StickerStat>
): void {
  const record: PublicCacheRecord<Record<string, StickerStat>> = {
    data: stats,
    cachedAt: Date.now(),
  };
  memoryStickerStats = record;
  writeStorageJson(STICKER_STATS_CACHE_KEY, record);
}

// ---------------- Atomic User Cache Reset & Cross-Tab Sync ----------------

export function resetMemoryCacheMirrors(): void {
  memoryAuth = undefined;
  memoryProfile = undefined;
  memoryMyKits = undefined;
  memoryMyCanvases = undefined;
  memoryPublicKits = undefined;
  memoryStickerStats = undefined;
}

export function clearAllUserCaches(): void {
  cacheGeneration += 1;
  memoryAuth = null;
  memoryProfile = null;
  memoryMyKits = null;
  memoryMyCanvases = null;
  for (const key of USER_CACHE_KEYS) {
    removeStorageKey(key);
  }
}

export function isSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!conn) return false;
  return Boolean(
    conn.saveData ||
      conn.effectiveType === '2g' ||
      conn.effectiveType === 'slow-2g'
  );
}
