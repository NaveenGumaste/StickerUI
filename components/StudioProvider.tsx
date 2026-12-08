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
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import {
  getSession,
  getStickerStats,
  recordStickerCopy,
  signOut as serviceSignOut,
  type AuthUser,
  type CopyFormat,
  type KitStickerItem,
  type StickerStat,
} from '@/lib/data-service';
import {
  getMyProfile,
  type UserProfile,
} from '@/lib/profile-service';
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
  savedIds: string[];
  customConfigs: Record<string, StickerConfig>;
  toggleSave: (id: string) => void;
  selectSticker: (sticker: StickerDefinition, overrideConfig?: Partial<StickerConfig>) => void;
  openSavedPack: (tab?: SavedPackTab) => void;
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

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(
    null
  );
  const [hasOpenedInspector, setHasOpenedInspector] = useState(false);
  const [isPackOpen, setIsPackOpen] = useState(false);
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

  // Hydrate auth session & aggregate copy stats once on mount, and refresh session on return/cross-tab change
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [sessionUser, statsMap] = await Promise.all([
          getSession(),
          getStickerStats(),
        ]);
        if (cancelled) return;
        setUser(sessionUser);
        setStickerStats(statsMap);
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    })();

    const syncSession = () => {
      void getSession().then((sessionUser) => {
        if (!cancelled) {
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
        }
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncSession();
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (
        !event.key ||
        event.key === 'stickerui:preview:session:v1' ||
        event.key.includes('stickerui-amplify-auth')
      ) {
        syncSession();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('storage', handleStorage);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const profileSyncVersionRef = useRef(0);

  // Hydrate active creator profile whenever signed-in user changes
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
    const loaded = await getMyProfile(activeUserId);
    if (profileSyncVersionRef.current === version) {
      setRawProfile(loaded);
      setProfileLoadedForUserId(activeUserId);
    }
  }, [activeUserId]);

  // Warm up primary routes in idle time so page transitions feel instant
  useEffect(() => {
    const warmRoutes = () => {
      for (const route of PREFETCH_ROUTES) {
        router.prefetch(route);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warmRoutes, { timeout: 600 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(id);
        }
      };
    }

    const timer = window.setTimeout(warmRoutes, 150);
    return () => window.clearTimeout(timer);
  }, [router]);

  const rawTheme = useSyncExternalStore(
    subscribeStorage,
    () => readStorageString(THEME_STORAGE_KEY),
    () => 'light'
  );

  const theme: ThemeMode = rawTheme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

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

  const selectedSticker = useMemo(
    () => STICKER_CATALOG.find((s) => s.id === selectedStickerId) ?? null,
    [selectedStickerId]
  );

  const activeConfig = useMemo(() => {
    if (!selectedSticker) return null;
    return mergeWithDefaults(selectedSticker, customConfigs[selectedSticker.id]);
  }, [selectedSticker, customConfigs]);

  const savedStickers = useMemo(
    () => STICKER_CATALOG.filter((s) => savedIds.includes(s.id)),
    [savedIds]
  );

  const setTheme = useCallback((next: ThemeMode) => {
    writeStorageString(THEME_STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  const toggleSave = useCallback(
    (id: string) => {
      const next = savedIds.includes(id)
        ? savedIds.filter((item) => item !== id)
        : [...savedIds, id];
      writeStorageString(SAVED_STORAGE_KEY, JSON.stringify(next));
    },
    [savedIds]
  );

  const selectSticker = useCallback(
    (sticker: StickerDefinition, overrideConfig?: Partial<StickerConfig>) => {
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
      setSelectedStickerId(sticker.id);
    },
    [customConfigs]
  );

  const openSavedPack = useCallback((tab: SavedPackTab = 'pack') => {
    setPackInitialTab(tab);
    setHasOpenedPack(true);
    setIsPackOpen(true);
  }, []);

  const loadKitIntoPack = useCallback(
    (items: KitStickerItem[]) => {
      const catalogMap = new Map(STICKER_CATALOG.map((s) => [s.id, s]));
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

      writeStorageString(SAVED_STORAGE_KEY, JSON.stringify(Array.from(nextSaved)));
      writeStorageString(CONFIG_STORAGE_KEY, JSON.stringify(nextConfigs));
    },
    [savedIds, customConfigs]
  );

  const updateConfig = useCallback(
    (next: StickerConfig) => {
      if (!selectedStickerId) return;
      writeStorageString(
        CONFIG_STORAGE_KEY,
        JSON.stringify({ ...customConfigs, [selectedStickerId]: next })
      );
    },
    [customConfigs, selectedStickerId]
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
      savedIds,
      customConfigs,
      toggleSave,
      selectSticker,
      openSavedPack,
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
      savedIds,
      customConfigs,
      toggleSave,
      selectSticker,
      openSavedPack,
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
          user={user}
          profile={profile}
          onSetTheme={setTheme}
          onOpenSavedPack={() => openSavedPack('pack')}
          onOpenMyKits={() => openSavedPack('my-kits')}
          onOpenAuth={() => openAuthModal({ mode: 'signin' })}
          onSignOut={() => void handleSignOut()}
        />

        <PageTransition>
          <main className="flex-1">{children}</main>

          <Footer
            theme={theme}
            onSetTheme={setTheme}
            onOpenSavedPack={() => openSavedPack('pack')}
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
            onClose={() => setSelectedStickerId(null)}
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
            onRemove={(id) =>
              writeStorageString(
                SAVED_STORAGE_KEY,
                JSON.stringify(savedIds.filter((item) => item !== id))
              )
            }
            onClearAll={() =>
              writeStorageString(SAVED_STORAGE_KEY, JSON.stringify([]))
            }
            onInspect={selectSticker}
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
