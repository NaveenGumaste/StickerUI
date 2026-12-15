'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  FolderHeart,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  FINISH_LABELS,
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import {
  generateReactPackBundle,
  getByteSizeLabel,
} from '@/lib/stickers/code-generator';
import {
  deleteKit,
  getCachedMyKitsSnapshot,
  listMyKits,
  type AuthUser,
  type StickerKit,
} from '@/lib/data-service';
import { StickerRenderer } from './StickerRenderer';

export type SavedPackTab = 'pack' | 'my-kits';

interface SavedPackDrawerProps {
  open: boolean;
  initialTab?: SavedPackTab;
  user: AuthUser | null;
  savedStickers: StickerDefinition[];
  customConfigs: Record<string, StickerConfig>;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onInspect: (sticker: StickerDefinition) => void;
  onRequireAuth: (
    reason: string,
    onAuthed: (authedUser: AuthUser) => void
  ) => void;
}

const STICKER_BY_ID = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

export function SavedPackDrawer({
  open,
  initialTab = 'pack',
  user,
  savedStickers,
  customConfigs,
  onClose,
  onRemove,
  onClearAll,
  onInspect,
  onRequireAuth,
}: SavedPackDrawerProps) {
  const [tabOverride, setTabOverride] = useState<SavedPackTab | null>(null);
  const activeTab: SavedPackTab = open ? (tabOverride ?? initialTab) : initialTab;
  const [copiedBundle, setCopiedBundle] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // My Kits tab state
  const [myKits, setMyKits] = useState<StickerKit[]>([]);
  const [loadingMyKits, setLoadingMyKits] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const handleClose = useCallback(() => {
    setTabOverride(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      if (!wasOpenRef.current) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      }
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 30);
      return () => {
        window.clearTimeout(timer);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const otherModalOpen = Array.from(
        document.querySelectorAll('[role="dialog"][aria-modal="true"]')
      ).some((el) => el !== dialogRef.current);
      if (!otherModalOpen) {
        const prev = previousFocusRef.current;
        if (prev && prev.isConnected) {
          prev.focus();
        } else {
          document.querySelector<HTMLElement>('[data-saved-pack]')?.focus();
        }
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, handleClose]);

  const refreshMyKits = useCallback(async (ownerId: string) => {
    const cached = getCachedMyKitsSnapshot(ownerId);
    if (cached.hasCache) {
      setMyKits(cached.kits);
      setLoadingMyKits(false);
    } else {
      setLoadingMyKits(true);
    }
    try {
      const list = await listMyKits(ownerId, { forceRefresh: true });
      setMyKits(list);
    } finally {
      setLoadingMyKits(false);
    }
  }, []);

  useEffect(() => {
    if (!open || activeTab !== 'my-kits' || !user) return;
    let cancelled = false;
    void (async () => {
      const cached = getCachedMyKitsSnapshot(user.id);
      if (cached.hasCache && !cancelled) {
        setMyKits(cached.kits);
        setLoadingMyKits(false);
        if (cached.isFresh) {
          return;
        }
      }
      const list = await listMyKits(user.id);
      if (!cancelled) {
        setMyKits(list);
        setLoadingMyKits(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, activeTab, user]);

  const bundleCode = React.useMemo(
    () =>
      open && savedStickers.length > 0
        ? generateReactPackBundle(
            savedStickers.map((sticker) => ({
              sticker,
              config: mergeWithDefaults(sticker, customConfigs[sticker.id]),
            }))
          )
        : '',
    [open, savedStickers, customConfigs]
  );

  const bundleSize = React.useMemo(
    () => (bundleCode ? getByteSizeLabel(bundleCode) : '0 B'),
    [bundleCode]
  );

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyBundle = async () => {
    if (!bundleCode) return;
    await copyText(bundleCode);
    setCopiedBundle(true);
    window.setTimeout(() => setCopiedBundle(false), 1800);
  };

  const handleCopyKitUrl = async (slug: string) => {
    const url = `${window.location.origin}/kit/${slug}`;
    await copyText(url);
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1800);
  };

  const handleDeleteKit = async (kitId: string) => {
    if (!user) return;
    setDeletingId(kitId);
    try {
      const { error } = await deleteKit(kitId, user.id);
      if (!error) {
        setMyKits((prev) => prev.filter((k) => k.id !== kitId));
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-pack-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl"
          >
            {/* Header */}
            <div className="border-b border-[#E4E7EC] dark:border-neutral-800 px-6 pt-4 pb-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2
                    id="saved-pack-title"
                    className="font-display text-lg font-bold text-[#0F172A] dark:text-white"
                  >
                    Saved Sticker Pack
                  </h2>
                  <p className="text-xs text-[#64748B] dark:text-neutral-400 tabular-nums">
                    {activeTab === 'pack' ? (
                      <>
                        {savedStickers.length} saved{' '}
                        {savedStickers.length === 1 ? 'sticker' : 'stickers'}
                        {savedStickers.length > 0
                          ? ` · ${bundleSize} React bundle`
                          : ''}
                      </>
                    ) : (
                      <>
                        {user
                          ? `${myKits.length} published ${myKits.length === 1 ? 'kit' : 'kits'}`
                          : 'Sign in to manage published kits'}
                      </>
                    )}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Saved Pack"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Tabs: Local Pack | My Published Kits */}
              <div
                role="tablist"
                aria-label="Saved pack views"
                className="mt-3.5 grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pack'}
                  onClick={() => setTabOverride('pack')}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'pack'
                      ? 'bg-white dark:bg-[#242424] text-[#0F172A] dark:text-white shadow-2xs'
                      : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  Local Pack ({savedStickers.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'my-kits'}
                  onClick={() => {
                    setTabOverride('my-kits');
                    if (user) {
                      setLoadingMyKits(true);
                    }
                  }}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'my-kits'
                      ? 'bg-white dark:bg-[#242424] text-[#0F172A] dark:text-white shadow-2xs'
                      : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  My Kits
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {activeTab === 'pack' ? (
                <>
                  {savedStickers.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center py-12">
                      <p className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
                        Your sticker pack is empty
                      </p>
                      <p className="mt-1.5 max-w-xs text-sm text-[#64748B] dark:text-neutral-400">
                        Bookmark stickers from the Stickerbook to customize and
                        export them as one React file.
                      </p>
                      <Link
                        href="/stickerbook"
                        prefetch={true}
                        onClick={onClose}
                        className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors"
                      >
                        Open Stickerbook
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <ul className="divide-y divide-[#E4E7EC] dark:divide-neutral-800">
                        {savedStickers.map((sticker) => {
                          const cfg = mergeWithDefaults(
                            sticker,
                            customConfigs[sticker.id]
                          );
                          return (
                            <li
                              key={sticker.id}
                              className="flex items-center justify-between gap-4 py-3.5 first:pt-0"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1B1B1B]">
                                  <StickerRenderer
                                    sticker={sticker}
                                    config={{ ...cfg, size: 48 }}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="font-display text-sm font-semibold text-[#0F172A] dark:text-neutral-100 truncate">
                                    {sticker.name}
                                  </p>
                                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                                    {FINISH_LABELS[cfg.finish]} · {cfg.size}px ·{' '}
                                    {cfg.accentColor}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onInspect(sticker);
                                  }}
                                  aria-label={`Customize ${sticker.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                                >
                                  <SlidersHorizontal
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onRemove(sticker.id)}
                                  aria-label={`Remove ${sticker.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#64748B] dark:text-neutral-400 hover:border-[#FECACA] dark:hover:border-red-900/60 hover:bg-[#FEF2F2] dark:hover:bg-red-950/40 hover:text-[#DC2626] dark:hover:text-red-400 cursor-pointer"
                                >
                                  <Trash2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                /* My Published Kits Tab */
                <div>
                  {!user ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <FolderHeart
                        className="h-8 w-8 text-[#64748B] dark:text-neutral-500"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-display text-base font-semibold text-[#0F172A] dark:text-white">
                        Sign in to view your published kits
                      </p>
                      <p className="mt-1 max-w-xs text-xs text-[#64748B] dark:text-neutral-400">
                        Manage the kits you have shared.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onRequireAuth(
                            'Sign in to manage your published sticker kits.',
                            (authed) => void refreshMyKits(authed.id)
                          )
                        }
                        className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
                      >
                        Sign In
                      </button>
                    </div>
                  ) : loadingMyKits ? (
                    <div className="space-y-3 py-4">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="h-24 animate-pulse rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818]"
                        />
                      ))}
                    </div>
                  ) : myKits.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <p className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
                        No published kits yet
                      </p>
                      <p className="mt-1 max-w-xs text-xs text-[#64748B] dark:text-neutral-400">
                        Save stickers to your Local Pack, then use Publish Your
                        Pack on the Community page to share a remixable kit URL.
                      </p>
                      <button
                        type="button"
                        onClick={() => setTabOverride('pack')}
                        className="mt-4 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-3.5 py-2 text-xs font-medium text-[#0F172A] dark:text-white cursor-pointer"
                      >
                        Back to Local Pack
                      </button>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {myKits.map((kit) => (
                        <li
                          key={kit.id}
                          className="rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717] p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white truncate">
                                {kit.title}
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] text-[#64748B] dark:text-neutral-400 tabular-nums">
                                {kit.items.length} stickers · {kit.remixCount}{' '}
                                {kit.remixCount === 1 ? 'remix' : 'remixes'}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={deletingId === kit.id}
                              onClick={() => void handleDeleteKit(kit.id)}
                              aria-label={`Delete ${kit.title}`}
                              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] dark:border-neutral-800 text-[#64748B] hover:border-[#FECACA] hover:text-[#DC2626] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center gap-2 overflow-hidden">
                            {kit.items.slice(0, 4).map((item, idx) => {
                              const def = STICKER_BY_ID.get(item.stickerId);
                              if (!def) return null;
                              return (
                                <div
                                  key={`${item.stickerId}-${idx}`}
                                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#1E1E1E]"
                                >
                                  <StickerRenderer
                                    sticker={def}
                                    config={mergeWithDefaults(def, {
                                      accentColor: item.color,
                                      finish: item.finish,
                                      peel: false,
                                      trigger: 'paused',
                                      size: 32,
                                    })}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            <Link
                              href={`/kit/${kit.slug}`}
                              prefetch={true}
                              onClick={onClose}
                              className="inline-flex items-center gap-1 rounded-md bg-[#111111] dark:bg-white px-2.5 py-1.5 text-xs font-medium text-white dark:text-neutral-950"
                            >
                              <span>Open Kit</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => void handleCopyKitUrl(kit.slug)}
                              className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] dark:border-neutral-700 bg-white dark:bg-[#222222] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] dark:text-neutral-200 cursor-pointer"
                            >
                              {copiedSlug === kit.slug ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copy Link</span>
                                </>
                              )}
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions (Local Pack Tab Only) */}
            {activeTab === 'pack' && savedStickers.length > 0 && (
              <div className="flex items-center justify-between gap-3 border-t border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] px-6 py-4">
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-medium text-[#64748B] dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  Clear All
                </button>

                <button
                  type="button"
                  onClick={handleCopyBundle}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-xs active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    copiedBundle
                      ? 'bg-[#059669] hover:bg-[#047857] text-white'
                      : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
                  }`}
                >
                  {copiedBundle ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied React Bundle</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy React Pack</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
