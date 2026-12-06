'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';

const InspectorDrawer = dynamic(
  () => import('./InspectorDrawer').then((mod) => mod.InspectorDrawer),
  { ssr: false }
);

const SavedPackDrawer = dynamic(
  () => import('./SavedPackDrawer').then((mod) => mod.SavedPackDrawer),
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

interface StudioContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  savedIds: string[];
  customConfigs: Record<string, StickerConfig>;
  toggleSave: (id: string) => void;
  selectSticker: (sticker: StickerDefinition) => void;
  openSavedPack: () => void;
  clearAllLocalData: () => void;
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
  const [hasOpenedPack, setHasOpenedPack] = useState(false);

  // Warm up secondary routes (especially /stickerbook) in idle time so page transitions feel instant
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

  // Synchronize external DOM class with React theme store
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

  const selectSticker = useCallback((sticker: StickerDefinition) => {
    setHasOpenedInspector(true);
    setSelectedStickerId(sticker.id);
  }, []);

  const openSavedPack = useCallback(() => {
    setHasOpenedPack(true);
    setIsPackOpen(true);
  }, []);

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
      clearAllLocalData,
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
      clearAllLocalData,
    ]
  );

  return (
    <StudioContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A] dark:bg-[#090909] dark:text-neutral-100 transition-colors duration-200">
        <Navbar
          savedCount={savedIds.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSavedPack={openSavedPack}
        />

        <PageTransition>
          <main className="flex-1">{children}</main>

          <Footer
            theme={theme}
            onSetTheme={setTheme}
            onOpenSavedPack={openSavedPack}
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
            onClose={() => setSelectedStickerId(null)}
            onChangeConfig={updateConfig}
            onToggleSave={toggleSave}
          />
        )}

        {hasOpenedPack && (
          <SavedPackDrawer
            open={isPackOpen}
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
          />
        )}
      </div>
    </StudioContext.Provider>
  );
}
