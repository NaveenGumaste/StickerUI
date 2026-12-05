'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { InspectorDrawer } from './InspectorDrawer';
import { SavedPackDrawer } from './SavedPackDrawer';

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
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [isPackOpen, setIsPackOpen] = useState(false);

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

  const setTheme = (next: ThemeMode) => {
    writeStorageString(THEME_STORAGE_KEY, next);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((item) => item !== id)
      : [...savedIds, id];
    writeStorageString(SAVED_STORAGE_KEY, JSON.stringify(next));
  };

  const updateConfig = (next: StickerConfig) => {
    if (!selectedStickerId) return;
    writeStorageString(
      CONFIG_STORAGE_KEY,
      JSON.stringify({ ...customConfigs, [selectedStickerId]: next })
    );
  };

  const clearAllLocalData = () => {
    removeStorageKeys([
      SAVED_STORAGE_KEY,
      CONFIG_STORAGE_KEY,
      THEME_STORAGE_KEY,
      ...Object.values(LEGACY_STORAGE_KEYS),
    ]);
  };

  const contextValue = useMemo<StudioContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      savedIds,
      customConfigs,
      toggleSave,
      selectSticker: (sticker) => setSelectedStickerId(sticker.id),
      openSavedPack: () => setIsPackOpen(true),
      clearAllLocalData,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, savedIds, customConfigs]
  );

  return (
    <StudioContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A] dark:bg-[#090909] dark:text-neutral-100 transition-colors duration-200">
        <Navbar
          savedCount={savedIds.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSavedPack={() => setIsPackOpen(true)}
        />

        <main className="flex-1">{children}</main>

        <Footer
          totalCount={STICKER_CATALOG.length}
          theme={theme}
          onSetTheme={setTheme}
          onOpenSavedPack={() => setIsPackOpen(true)}
          onSelectSticker={(sticker) => setSelectedStickerId(sticker.id)}
        />

        <InspectorDrawer
          sticker={selectedSticker}
          config={activeConfig}
          isSaved={selectedSticker ? savedIds.includes(selectedSticker.id) : false}
          onClose={() => setSelectedStickerId(null)}
          onChangeConfig={updateConfig}
          onToggleSave={toggleSave}
        />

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
          onInspect={(sticker) => setSelectedStickerId(sticker.id)}
        />
      </div>
    </StudioContext.Provider>
  );
}
