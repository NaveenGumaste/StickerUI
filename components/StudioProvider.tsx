'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  getLoadedFullCatalogSync,
  loadFullCatalog,
} from '@/lib/stickers/catalog-loader';
import {
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import {
  getCachedSessionSnapshot,
  getCachedStickerStatsSnapshot,
  getSession,
  getStickerStats,
  listMyCanvases,
  listMyKits,
  listPublicKits,
  recordStickerCopy,
  signOut as serviceSignOut,
  type AuthUser,
  type CopyFormat,
  type KitStickerItem,
  type StickerStat,
} from '@/lib/data-service';
import {
  getCachedMyProfileSnapshot,
  getMyProfile,
  type UserProfile,
} from '@/lib/profile-service';
import {
  AUTH_CACHE_KEY,
  AUTH_CACHE_TTL_MS,
  MY_CANVASES_CACHE_KEY,
  MY_KITS_CACHE_KEY,
  PROFILE_CACHE_KEY,
  isSaveDataEnabled,
  resetMemoryCacheMirrors,
} from '@/lib/client-cache';
import {
  SOUND_STORAGE_KEY,
  playClickPop,
  playRemovePoof,
  playSuccessPop,
  syncSoundEnabledCache,
} from '@/lib/sound-effects';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';
import type { SavedPackTab } from './SavedPackDrawer';

const InspectorDrawer = dynamic(
  () => import('./InspectorDrawer').then((mod) => mod.InspectorDrawer),
  { ssr: false }
);

const SavedPackDrawer = dynamic(
  () => import('./SavedPackDrawer').then((mod) => mod.SavedPackDrawer),
  { ssr: false }
);

const AuthModal = dynamic(
  () => import('./AuthModal').then((mod) => mod.AuthModal),
  { ssr: false }
);

const BrandMatcherModal = dynamic(
  () => import('./BrandMatcherModal').then((mod) => mod.BrandMatcherModal),
  { ssr: false }
);

const PublishKitModal = dynamic(
  () => import('./PublishKitModal').then((mod) => mod.PublishKitModal),
  { ssr: false }
);

export type ThemeMode = 'light' | 'dark';

const SAVED_STORAGE_KEY = 'stickerui:saved-pack:v1';
const CONFIG_STORAGE_KEY = 'stickerui:custom-configs:v1';
const THEME_STORAGE_KEY = 'stickerui:theme:v1';
const STORAGE_EVENT = 'stickerui:storage-update';

const LEGACY_STORAGE_KEYS: Record<string, string> = {
  [SAVED_STORAGE_KEY]: 'diecut:saved-pack:v1',
  [CONFIG_STORAGE_KEY]: 'diecut:custom-configs:v1',
  [THEME_STORAGE_KEY]: 'diecut:theme:v1',
};

const PREFETCH_ROUTES = [
  '/',
  '/stickerbook',
  '/studio',
  '/community',
  '/profile',
  '/about',
  '/changelog',
  '/privacy',
] as const;

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readStorageString(key: string): string {
  try {
    const current = window.localStorage.getItem(key);
    if (current !== null) return current;
    const legacyKey = LEGACY_STORAGE_KEYS[key];
    return legacyKey ? (window.localStorage.getItem(legacyKey) ?? '') : '';
  } catch {
    return '';
  }
}

function writeStorageString(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage write errors in restricted sandboxes
  }
}

function removeStorageKeys(keys: string[]) {
  try {
    for (const key of keys) {
      window.localStorage.removeItem(key);
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage clear errors
  }
}

export interface AuthPromptOptions {
  mode?: 'signin' | 'signup';
  reason?: string;
  onSuccess?: (user: AuthUser) => void;
}

interface StudioContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (next: boolean) => void;
  toggleSound: () => void;
  savedIds: string[];
  customConfigs: Record<string, StickerConfig>;
  toggleSave: (id: string) => void;
  selectSticker: (sticker: StickerDefinition, overrideConfig?: Partial<StickerConfig>) => void;
  openSavedPack: (tab?: SavedPackTab) => void;
  openShareKit: () => void;
  loadKitIntoPack: (items: KitStickerItem[]) => void;
  clearAllLocalData: () => void;
  user: AuthUser | null;
  authLoading: boolean;
  profile: UserProfile | null;
  profileLoading: boolean;
  setProfile: (next: UserProfile | null) => void;
  refreshProfile: () => Promise<void>;
  openAuthModal: (options?: AuthPromptOptions) => void;
  signOut: () => Promise<void>;
  openBrandMatcher: () => void;
  stickerStats: Record<string, StickerStat>;
  trackStickerCopy: (stickerId: string, format: CopyFormat) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used within StudioProvider');
  }
  return ctx;
}

export function StudioProvider({
  children,
  footerStickers,
}: {
  children: React.ReactNode;
  footerStickers: StickerDefinition[];
}) {
  const router = useRouter();
  const [selectedSticker, setSelectedSticker] =
    useState<StickerDefinition | null>(null);
  const [fullCatalog, setFullCatalog] = useState<StickerDefinition[] | null>(
    () => getLoadedFullCatalogSync()
  );
  const [hasOpenedInspector, setHasOpenedInspector] = useState(false);
  const [isPackOpen, setIsPackOpen] = useState(false);
  const [shareKitOpen, setShareKitOpen] = useState(false);
  const [hasOpenedShareKit, setHasOpenedShareKit] = useState(false);
  const [packInitialTab, setPackInitialTab] = useState<SavedPackTab>('pack');
  const [hasOpenedPack, setHasOpenedPack] = useState(false);

  // Auth modal & session state
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [rawProfile, setRawProfile] = useState<UserProfile | null>(null);
  const [profileLoadedForUserId, setProfileLoadedForUserId] = useState<string>('');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [hasOpenedAuth, setHasOpenedAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authReason, setAuthReason] = useState<string | null>(null);
  const pendingAuthCallbackRef = useRef<((u: AuthUser) => void) | null>(null);

  // Brand matcher modal state
  const [brandMatcherOpen, setBrandMatcherOpen] = useState(false);
  const [hasOpenedMatcher, setHasOpenedMatcher] = useState(false);

  // Aggregate sticker copy stats (loaded once on mount, updated optimistically)
  const [stickerStats, setStickerStats] = useState<Record<string, StickerStat>>(
    {}
  );

  // Hydrate auth session, profile, & stats immediately from client cache, then revalidate on a 5-min SWR cadence
  useEffect(() => {
    let cancelled = false;

    const applyUserIfChanged = (sessionUser: AuthUser | null) => {
      setUser((prev) => {
        if (
          prev?.id === sessionUser?.id &&
          prev?.email === sessionUser?.email &&
          prev?.name === sessionUser?.name
        ) {
          return prev;
        }
        return sessionUser;
      });
    };

    void (async () => {
      try {
        const cachedAuth = getCachedSessionSnapshot();
        if (cachedAuth.hasCache && !cancelled) {
          applyUserIfChanged(cachedAuth.user);
          setAuthLoading(false);
          if (cachedAuth.user?.id) {
            const cachedProf = getCachedMyProfileSnapshot(cachedAuth.user.id);
            if (cachedProf.hasCache) {
              setRawProfile(cachedProf.profile);
              setProfileLoadedForUserId(cachedAuth.user.id);
            }
          }
        }

        const cachedStats = getCachedStickerStatsSnapshot();
        if (cachedStats.hasCache && !cancelled) {
          setStickerStats(cachedStats.stats);
        }

        const tasks: Promise<void>[] = [];

        if (!cachedAuth.hasCache || !cachedAuth.isFresh) {
          tasks.push(
            getSession().then((sessionUser) => {
              if (!cancelled) {
                applyUserIfChanged(sessionUser);
                if (!sessionUser) {
                  setRawProfile(null);
                  setProfileLoadedForUserId('');
                }
              }
            })
          );
        }

        if (!cachedStats.hasCache || !cachedStats.isFresh) {
          tasks.push(
            getStickerStats().then((statsMap) => {
              if (!cancelled) setStickerStats(statsMap);
            })
          );
        }

        if (tasks.length > 0) {
          await Promise.all(tasks);
        }
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    })();

    const syncSession = (forceRefresh = false) => {
      const snap = getCachedSessionSnapshot();
      if (!forceRefresh && snap.hasCache && snap.isFresh) {
        applyUserIfChanged(snap.user);
        return;
      }
      void getSession({ forceRefresh }).then((sessionUser) => {
        if (!cancelled) {
          applyUserIfChanged(sessionUser);
          if (!sessionUser) {
            setRawProfile(null);
            setProfileLoadedForUserId('');
          }
        }
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncSession(false);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      const key = event.key;
      if (
        !key ||
        key === AUTH_CACHE_KEY ||
        key === PROFILE_CACHE_KEY ||
        key === MY_KITS_CACHE_KEY ||
        key === MY_CANVASES_CACHE_KEY ||
        key === 'stickerui:preview:session:v1' ||
        key.includes('stickerui-amplify-auth')
      ) {
        resetMemoryCacheMirrors();
        const nextSnap = getCachedSessionSnapshot();
        if (nextSnap.hasCache) {
          applyUserIfChanged(nextSnap.user);
          if (nextSnap.user?.id) {
            const nextProf = getCachedMyProfileSnapshot(nextSnap.user.id);
            if (nextProf.hasCache) {
              setRawProfile(nextProf.profile);
              setProfileLoadedForUserId(nextSnap.user.id);
            }
          } else {
            setRawProfile(null);
            setProfileLoadedForUserId('');
          }
        } else if (
          key === AUTH_CACHE_KEY ||
          key === 'stickerui:preview:session:v1' ||
          key?.includes('stickerui-amplify-auth')
        ) {
          // Another tab signed out — verify and clear immediately
          applyUserIfChanged(null);
          setRawProfile(null);
          setProfileLoadedForUserId('');
        }
        syncSession(false);
      }
    };

    // Quietly revalidate Amplify auth in the background every 5 minutes while tab is active
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        syncSession(false);
      }
    }, AUTH_CACHE_TTL_MS);

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('storage', handleStorage);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const profileSyncVersionRef = useRef(0);

  // Hydrate active creator profile from cache first, refreshing in background if stale
  const activeUserId = user?.id ?? '';
  const profile =
    activeUserId && rawProfile?.ownerId === activeUserId ? rawProfile : null;
  const profileLoading =
    Boolean(activeUserId) && profileLoadedForUserId !== activeUserId;

  useEffect(() => {
    if (!activeUserId) return;
    let cancelled = false;
    const version = ++profileSyncVersionRef.current;

    void (async () => {
      try {
        const cached = getCachedMyProfileSnapshot(activeUserId);
        if (cached.hasCache && !cancelled && profileSyncVersionRef.current === version) {
          setRawProfile(cached.profile);
          setProfileLoadedForUserId(activeUserId);
          if (cached.isFresh) {
            return;
          }
        }

        const loaded = await getMyProfile(activeUserId);
        if (!cancelled && profileSyncVersionRef.current === version) {
          setRawProfile(loaded);
        }
      } finally {
        if (!cancelled && profileSyncVersionRef.current === version) {
          setProfileLoadedForUserId(activeUserId);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activeUserId]);

  const setProfile = useCallback((next: UserProfile | null) => {
    profileSyncVersionRef.current += 1;
    setRawProfile(next);
    if (next?.ownerId) {
      setProfileLoadedForUserId(next.ownerId);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!activeUserId) {
      profileSyncVersionRef.current += 1;
      setRawProfile(null);
      return;
    }
    const version = ++profileSyncVersionRef.current;
    const loaded = await getMyProfile(activeUserId, { forceRefresh: true });
    if (profileSyncVersionRef.current === version) {
      setRawProfile(loaded);
      setProfileLoadedForUserId(activeUserId);
    }
  }, [activeUserId]);

  // Idle background auto-prefetching for all navigation routes and shared page data
  useEffect(() => {
    const warmRoutesAndPublicData = () => {
      for (const route of PREFETCH_ROUTES) {
        router.prefetch(route);
      }

      if (isSaveDataEnabled()) return;

      // Quietly pre-warm the full 134-sticker catalog chunk during browser idle time
      void loadFullCatalog().then((catalog) => {
        setFullCatalog((prev) => prev ?? catalog);
      });

      // The home page renders catalog stickers only. No kit detail links are visible there.
      if (window.location.pathname === '/') return;

      // Pre-warm public community kits & top kit detail routes during idle time
      void listPublicKits({ sortBy: 'trending' }).then((kits) => {
        for (const kit of kits.slice(0, 3)) {
          if (kit.slug) {
            router.prefetch(`/kit/${kit.slug}`);
          }
        }
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warmRoutesAndPublicData, {
        timeout: 600,
      });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(id);
        }
      };
    }

    const timer = window.setTimeout(warmRoutesAndPublicData, 150);
    return () => window.clearTimeout(timer);
  }, [router]);

  // Idle background pre-warming for signed-in user's kits, canvases, and public profile route
  const publicHandle = profile?.isPublic ? profile.handle : '';
  useEffect(() => {
    if (!activeUserId) return;

    const warmUserWorkspace = () => {
      if (publicHandle) {
        router.prefetch(`/u/${publicHandle}`);
      }
      if (isSaveDataEnabled()) return;

      void Promise.all([
        getMyProfile(activeUserId),
        listMyKits(activeUserId),
        listMyCanvases(activeUserId),
      ]);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warmUserWorkspace, { timeout: 900 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(id);
        }
      };
    }

    const timer = window.setTimeout(warmUserWorkspace, 250);
    return () => window.clearTimeout(timer);
  }, [activeUserId, publicHandle, router]);

  const rawTheme = useSyncExternalStore(
    subscribeStorage,
    () => readStorageString(THEME_STORAGE_KEY),
    () => 'light'
  );

  const theme: ThemeMode = rawTheme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const rawSound = useSyncExternalStore(
    subscribeStorage,
    () => readStorageString(SOUND_STORAGE_KEY),
    () => 'true'
  );

  const soundEnabled = rawSound !== 'false';

  useEffect(() => {
    syncSoundEnabledCache(soundEnabled);
  }, [soundEnabled]);

  const rawSaved = useSyncExternalStore(
    subscribeStorage,
    () => readStorageString(SAVED_STORAGE_KEY),
    () => ''
  );

  const rawConfigs = useSyncExternalStore(
    subscribeStorage,
    () => readStorageString(CONFIG_STORAGE_KEY),
    () => ''
  );

  const savedIds = useMemo<string[]>(() => {
    if (!rawSaved) return [];
    try {
      const parsed = JSON.parse(rawSaved);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  }, [rawSaved]);

  const customConfigs = useMemo<Record<string, StickerConfig>>(() => {
    if (!rawConfigs) return {};
    try {
      const parsed = JSON.parse(rawConfigs);
      return parsed && typeof parsed === 'object'
        ? (parsed as Record<string, StickerConfig>)
        : {};
    } catch {
      return {};
    }
  }, [rawConfigs]);

  // Hydrate full catalog on demand whenever user has saved stickers or opens Saved Pack
  useEffect(() => {
    if (fullCatalog) return;
    if (savedIds.length === 0 && !isPackOpen) return;
    let cancelled = false;
    void loadFullCatalog().then((catalog) => {
      if (!cancelled) {
        setFullCatalog(catalog);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [fullCatalog, savedIds.length, isPackOpen]);

  const activeConfig = useMemo(() => {
    if (!selectedSticker) return null;
    return mergeWithDefaults(selectedSticker, customConfigs[selectedSticker.id]);
  }, [selectedSticker, customConfigs]);

  const savedStickers = useMemo(() => {
    if (savedIds.length === 0) return [];
    const source = fullCatalog ?? footerStickers;
    return source.filter((s) => savedIds.includes(s.id));
  }, [fullCatalog, footerStickers, savedIds]);

  const setTheme = useCallback((next: ThemeMode) => {
    writeStorageString(THEME_STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  const setSoundEnabled = useCallback((next: boolean) => {
    syncSoundEnabledCache(next);
    writeStorageString(SOUND_STORAGE_KEY, next ? 'true' : 'false');
    if (next) {
      playClickPop(0.85);
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(!soundEnabled);
  }, [setSoundEnabled, soundEnabled]);

  const toggleSave = useCallback(
    (id: string) => {
      const removing = savedIds.includes(id);
      const next = removing
        ? savedIds.filter((item) => item !== id)
        : [...savedIds, id];
      writeStorageString(SAVED_STORAGE_KEY, JSON.stringify(next));
      if (removing) {
        playRemovePoof();
      } else {
        playSuccessPop();
      }
    },
    [savedIds]
  );

  const selectSticker = useCallback(
    (sticker: StickerDefinition, overrideConfig?: Partial<StickerConfig>) => {
      playClickPop();
      if (overrideConfig) {
        const merged = mergeWithDefaults(sticker, {
          ...customConfigs[sticker.id],
          ...overrideConfig,
        });
        writeStorageString(
          CONFIG_STORAGE_KEY,
          JSON.stringify({ ...customConfigs, [sticker.id]: merged })
        );
      }
      setHasOpenedInspector(true);
      setSelectedSticker(sticker);
    },
    [customConfigs]
  );

  const openSavedPack = useCallback((tab: SavedPackTab = 'pack') => {
    playClickPop(0.75);
    setPackInitialTab(tab);
    setHasOpenedPack(true);
    setIsPackOpen(true);
  }, []);

  const openShareKit = useCallback(() => {
    playClickPop(0.75);
    setHasOpenedShareKit(true);
    setShareKitOpen(true);
  }, []);

  const loadKitIntoPack = useCallback(
    (items: KitStickerItem[]) => {
      const applyWithCatalog = (catalog: StickerDefinition[]) => {
        const catalogMap = new Map(catalog.map((s) => [s.id, s]));
        const nextSaved = new Set(savedIds);
        const nextConfigs: Record<string, StickerConfig> = { ...customConfigs };

        for (const item of items) {
          const def = catalogMap.get(item.stickerId);
          if (!def) continue;
          nextSaved.add(def.id);
          nextConfigs[def.id] = mergeWithDefaults(def, {
            accentColor: item.color,
            finish: item.finish,
            peel: item.peel,
            trigger: def.isStatic ? 'paused' : item.motion,
            size: item.size,
          });
        }

        writeStorageString(
          SAVED_STORAGE_KEY,
          JSON.stringify(Array.from(nextSaved))
        );
        writeStorageString(CONFIG_STORAGE_KEY, JSON.stringify(nextConfigs));
        playSuccessPop();
      };

      const loaded = fullCatalog ?? getLoadedFullCatalogSync();
      if (loaded) {
        applyWithCatalog(loaded);
        return;
      }

      void loadFullCatalog().then((catalog) => {
        setFullCatalog(catalog);
        applyWithCatalog(catalog);
      });
    },
    [savedIds, customConfigs, fullCatalog]
  );

  const updateStickerConfig = useCallback(
    (id: string, next: StickerConfig) => {
      writeStorageString(
        CONFIG_STORAGE_KEY,
        JSON.stringify({ ...customConfigs, [id]: next })
      );
    },
    [customConfigs]
  );

  const updateConfig = useCallback(
    (next: StickerConfig) => {
      if (!selectedSticker) return;
      updateStickerConfig(selectedSticker.id, next);
    },
    [selectedSticker, updateStickerConfig]
  );

  const clearAllLocalData = useCallback(() => {
    removeStorageKeys([
      SAVED_STORAGE_KEY,
      CONFIG_STORAGE_KEY,
      THEME_STORAGE_KEY,
      ...Object.values(LEGACY_STORAGE_KEYS),
    ]);
  }, []);

  const openAuthModal = useCallback((options?: AuthPromptOptions) => {
    setAuthMode(options?.mode ?? 'signin');
    setAuthReason(options?.reason ?? null);
    pendingAuthCallbackRef.current = options?.onSuccess ?? null;
    setHasOpenedAuth(true);
    setAuthModalOpen(true);
  }, []);

  const handleAuthSuccess = useCallback((authedUser: AuthUser) => {
    setUser(authedUser);
    setAuthModalOpen(false);
    const pending = pendingAuthCallbackRef.current;
    pendingAuthCallbackRef.current = null;
    if (pending) {
      pending(authedUser);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    await serviceSignOut();
    setUser(null);
    setRawProfile(null);
    setProfileLoadedForUserId('');
  }, []);

  const openBrandMatcher = useCallback(() => {
    setHasOpenedMatcher(true);
    setBrandMatcherOpen(true);
  }, []);

  const trackStickerCopy = useCallback(
    (stickerId: string, format: CopyFormat) => {
      setStickerStats((prev) => {
        const cur = prev[stickerId] ?? {
          stickerId,
          totalCopies: 0,
          tsxCopies: 0,
          svgCopies: 0,
          htmlCopies: 0,
          updatedAt: new Date().toISOString(),
        };
        return {
          ...prev,
          [stickerId]: {
            ...cur,
            totalCopies: cur.totalCopies + 1,
            tsxCopies: cur.tsxCopies + (format === 'tsx' ? 1 : 0),
            svgCopies: cur.svgCopies + (format === 'svg' ? 1 : 0),
            htmlCopies: cur.htmlCopies + (format === 'html' ? 1 : 0),
            updatedAt: new Date().toISOString(),
          },
        };
      });
      void recordStickerCopy(stickerId, format);
    },
    []
  );

  const contextValue = useMemo<StudioContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      savedIds,
      customConfigs,
      toggleSave,
      selectSticker,
      openSavedPack,
      openShareKit,
      loadKitIntoPack,
      clearAllLocalData,
      user,
      authLoading,
      profile,
      profileLoading,
      setProfile,
      refreshProfile,
      openAuthModal,
      signOut: handleSignOut,
      openBrandMatcher,
      stickerStats,
      trackStickerCopy,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      savedIds,
      customConfigs,
      toggleSave,
      selectSticker,
      openSavedPack,
      openShareKit,
      loadKitIntoPack,
      clearAllLocalData,
      user,
      authLoading,
      profile,
      profileLoading,
      setProfile,
      refreshProfile,
      openAuthModal,
      handleSignOut,
      openBrandMatcher,
      stickerStats,
      trackStickerCopy,
    ]
  );

  return (
    <StudioContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A] dark:bg-[#090909] dark:text-neutral-100 transition-colors duration-200">
        <Navbar
          savedCount={savedIds.length}
          theme={theme}
          soundEnabled={soundEnabled}
          user={user}
          profile={profile}
          onSetTheme={setTheme}
          onToggleSound={toggleSound}
          onOpenSavedPack={openShareKit}
          onOpenMyKits={() => openSavedPack('my-kits')}
          onOpenAuth={() => openAuthModal({ mode: 'signin' })}
          onSignOut={() => void handleSignOut()}
        />

        <PageTransition>
          <main className="flex-1">{children}</main>

          <Footer
            stickers={footerStickers}
            theme={theme}
            onSetTheme={setTheme}
            onOpenSavedPack={openShareKit}
            onSelectSticker={selectSticker}
          />
        </PageTransition>

        {hasOpenedInspector && (
          <InspectorDrawer
            sticker={selectedSticker}
            config={activeConfig}
            isSaved={
              selectedSticker ? savedIds.includes(selectedSticker.id) : false
            }
            stat={
              selectedSticker ? stickerStats[selectedSticker.id] : undefined
            }
            onClose={() => setSelectedSticker(null)}
            onChangeConfig={updateConfig}
            onToggleSave={toggleSave}
            onTrackCopy={trackStickerCopy}
          />
        )}

        {hasOpenedPack && (
          <SavedPackDrawer
            open={isPackOpen}
            initialTab={packInitialTab}
            user={user}
            savedStickers={savedStickers}
            customConfigs={customConfigs}
            onClose={() => setIsPackOpen(false)}
            onRemove={(id) => {
              playRemovePoof();
              writeStorageString(
                SAVED_STORAGE_KEY,
                JSON.stringify(savedIds.filter((item) => item !== id))
              );
            }}
            onClearAll={() => {
              playRemovePoof();
              writeStorageString(SAVED_STORAGE_KEY, JSON.stringify([]));
            }}
            onInspect={selectSticker}
            onRequireAuth={(reason, onAuthed) =>
              openAuthModal({ mode: 'signin', reason, onSuccess: onAuthed })
            }
          />
        )}

        {hasOpenedShareKit && (
          <PublishKitModal
            open={shareKitOpen}
            user={user}
            savedStickers={savedStickers}
            customConfigs={customConfigs}
            onClose={() => setShareKitOpen(false)}
            onManagePack={() => {
              setShareKitOpen(false);
              openSavedPack('pack');
            }}
            onUpdateConfig={updateStickerConfig}
            onRequireAuth={(reason, onAuthed) =>
              openAuthModal({ mode: 'signin', reason, onSuccess: onAuthed })
            }
          />
        )}

        {hasOpenedAuth && (
          <AuthModal
            open={authModalOpen}
            initialMode={authMode}
            reason={authReason}
            onClose={() => {
              setAuthModalOpen(false);
              pendingAuthCallbackRef.current = null;
            }}
            onSuccess={handleAuthSuccess}
          />
        )}

        {hasOpenedMatcher && (
          <BrandMatcherModal
            open={brandMatcherOpen}
            user={user}
            onClose={() => setBrandMatcherOpen(false)}
            onRequireAuth={(reason, onAuthed) =>
              openAuthModal({ mode: 'signin', reason, onSuccess: onAuthed })
            }
            onLoadIntoPack={(items) => {
              loadKitIntoPack(items);
            }}
          />
        )}
      </div>
    </StudioContext.Provider>
  );
}
