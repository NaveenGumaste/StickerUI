'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FolderHeart,
  Loader2,
  Plus,
  RotateCcw,
  Share2,
  X,
} from 'lucide-react';
import {
  CURATED_SWATCHES,
  FINISH_LABELS,
  getDefaultConfig,
  isValidHex,
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  KIT_VIBE_TAGS,
  publishKit,
  type AuthUser,
  type KitStickerItem,
  type StickerKit,
} from '@/lib/data-service';
import {
  playClickPop,
  playFinishTick,
  playResetCascade,
  playSuccessPop,
} from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';

const DESCRIPTION_LIMIT = 160;
const VIBE_LIMIT = 3;

const FINISH_OPTIONS: {
  id: StickerFinish;
  label: string;
  orbStyle: React.CSSProperties;
}[] = [
  {
    id: 'flat',
    label: 'Flat',
    orbStyle: {
      background: '#eeeae0',
      boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.14)',
    },
  },
  {
    id: 'glossy',
    label: 'Glossy',
    orbStyle: {
      background:
        'linear-gradient(135deg, #b9c5d8 10%, #ffffff 47%, #a1abc0 52%, #e2e9fc 90%)',
      boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.12)',
    },
  },
  {
    id: 'foil',
    label: 'Foil',
    orbStyle: {
      background:
        'conic-gradient(from 40deg, #96eeff, #b09eff, #ffbceb, #fff18c, #8affd9, #96eeff)',
      boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.12)',
    },
  },
];

const FIELD_CLASS =
  'w-full rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API unavailable');
    }
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    try {
      textarea.select();
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

interface PublishKitModalProps {
  open: boolean;
  user: AuthUser | null;
  savedStickers: StickerDefinition[];
  customConfigs: Record<string, StickerConfig>;
  onClose: () => void;
  onManagePack?: () => void;
  onUpdateConfig: (stickerId: string, next: StickerConfig) => void;
  onRequireAuth: (
    reason: string,
    onAuthed: (authedUser: AuthUser) => void
  ) => void;
  onPublished?: (kit: StickerKit) => void;
}

export function PublishKitModal({
  open,
  user,
  savedStickers,
  customConfigs,
  onClose,
  onManagePack,
  onUpdateConfig,
  onRequireAuth,
  onPublished,
}: PublishKitModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <PublishKitModalContent
          user={user}
          savedStickers={savedStickers}
          customConfigs={customConfigs}
          onClose={onClose}
          onManagePack={onManagePack}
          onUpdateConfig={onUpdateConfig}
          onRequireAuth={onRequireAuth}
          onPublished={onPublished}
        />
      )}
    </AnimatePresence>
  );
}

function PublishKitModalContent({
  user,
  savedStickers,
  customConfigs,
  onClose,
  onManagePack,
  onUpdateConfig,
  onRequireAuth,
  onPublished,
}: Omit<PublishKitModalProps, 'open'>) {
  const titleId = useId();
  const formId = useId();
  const vibeHintId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);
  const draftRevisionRef = useRef(0);
  const isMountedRef = useRef(true);
  const copyTimerRef = useRef<number | null>(null);

  const [kitTitle, setKitTitle] = useState('');
  const [kitDesc, setKitDesc] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [publishing, setPublishing] = useState(false);
  const [waking, setWaking] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [staleNotice, setStaleNotice] = useState<{
    title: string;
    slug: string;
  } | null>(null);
  const [draftVersion, setDraftVersion] = useState(0);
  const [publishedResult, setPublishedResult] = useState<{
    kit: StickerKit;
    shareUrl: string;
    packSignature: string;
    draftVersion: number;
  } | null>(null);
  const [copiedState, setCopiedState] = useState<string | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);

  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(
    () => savedStickers[0]?.id ?? null
  );

  const packItems = useMemo<KitStickerItem[]>(
    () =>
      savedStickers.map((sticker) => {
        const cfg = mergeWithDefaults(sticker, customConfigs[sticker.id]);
        return {
          stickerId: sticker.id,
          color: cfg.accentColor,
          finish: cfg.finish,
          peel: cfg.peel,
          motion: sticker.isStatic ? 'paused' : cfg.trigger,
          size: cfg.size,
        };
      }),
    [savedStickers, customConfigs]
  );

  const packSignature = useMemo(() => JSON.stringify(packItems), [packItems]);
  const packSignatureRef = useRef(packSignature);

  const activePublished =
    publishedResult &&
    publishedResult.packSignature === packSignature &&
    publishedResult.draftVersion === draftVersion
      ? publishedResult
      : null;

  const publishedKit = activePublished?.kit ?? null;
  const shareUrl = activePublished?.shareUrl ?? '';
  const copied = Boolean(shareUrl && copiedState === shareUrl);

  const atVibeLimit = selectedTags.length >= VIBE_LIMIT;

  const selectedSticker = useMemo(
    () =>
      savedStickers.find((s) => s.id === selectedStickerId) ??
      savedStickers[0] ??
      null,
    [savedStickers, selectedStickerId]
  );

  const selectedConfig = useMemo(() => {
    if (!selectedSticker) return null;
    return mergeWithDefaults(
      selectedSticker,
      customConfigs[selectedSticker.id]
    );
  }, [selectedSticker, customConfigs]);

  const isCustomColor = useMemo(() => {
    if (!selectedConfig) return false;
    return !CURATED_SWATCHES.some(
      (s) => s.hex.toLowerCase() === selectedConfig.accentColor.toLowerCase()
    );
  }, [selectedConfig]);

  const isStickerModified = useMemo(() => {
    if (!selectedSticker || !selectedConfig) return false;
    const def = getDefaultConfig(selectedSticker);
    return (
      selectedConfig.finish !== def.finish ||
      selectedConfig.accentColor.toLowerCase() !== def.accentColor.toLowerCase()
    );
  }, [selectedSticker, selectedConfig]);

  useEffect(() => {
    packSignatureRef.current = packSignature;
  }, [packSignature]);

  useEffect(() => {
    isMountedRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const focusTimer = window.setTimeout(() => titleRef.current?.focus(), 30);
    return () => {
      isMountedRef.current = false;
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      const prev = previousFocusRef.current;
      if (!skipRestoreFocusRef.current && prev && prev.isConnected) {
        prev.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const dialogs = document.querySelectorAll(
        '[role="dialog"][aria-modal="true"]'
      );
      const top = dialogs[dialogs.length - 1];
      if (top !== dialogRef.current) return;

      if (e.key === 'Escape') {
        if (!publishing) onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => {
          if (el.closest('[hidden], [inert]')) return false;
          const style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden';
        });
        if (focusables.length === 0) {
          e.preventDefault();
          dialogRef.current.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (
            !active ||
            active === first ||
            !dialogRef.current.contains(active)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          !active ||
          active === last ||
          !dialogRef.current.contains(active)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, publishing]);

  const clearLink = () => {
    draftRevisionRef.current += 1;
    setDraftVersion((prev) => prev + 1);
    setPublishedResult(null);
    setCopiedState(null);
    setCopyFailed(false);
    setPublishError(null);
    setStaleNotice(null);
  };

  const toggleVibeTag = (tag: string) => {
    playClickPop(0.75);
    setSelectedTags((prev) => {
      if (prev.includes(tag)) return prev.filter((item) => item !== tag);
      if (prev.length >= VIBE_LIMIT) return prev;
      return [...prev, tag];
    });
    clearLink();
  };

  const patchSelectedConfig = (
    patch: Partial<Pick<StickerConfig, 'finish' | 'accentColor'>>
  ) => {
    if (!selectedSticker || !selectedConfig) return;
    const nextConfig = { ...selectedConfig, ...patch };
    if (
      nextConfig.finish === selectedConfig.finish &&
      nextConfig.accentColor.toLowerCase() === selectedConfig.accentColor.toLowerCase()
    ) {
      return;
    }
    onUpdateConfig(selectedSticker.id, nextConfig);
    clearLink();
  };

  const handleResetSticker = () => {
    if (!selectedSticker || !selectedConfig) return;
    playResetCascade();
    const def = getDefaultConfig(selectedSticker);
    onUpdateConfig(selectedSticker.id, {
      ...selectedConfig,
      finish: def.finish,
      accentColor: def.accentColor,
    });
    clearLink();
  };

  const executePublish = async (
    authedUser: AuthUser,
    snapshot: {
      title: string;
      desc: string;
      tags: string[];
      items: KitStickerItem[];
      revision: number;
      packSignature: string;
    }
  ) => {
    setPublishing(true);
    setPublishError(null);
    setStaleNotice(null);
    setWaking(false);

    try {
      const result = await publishKit(
        {
          title: snapshot.title || 'My Sticker Kit',
          description: snapshot.desc,
          tags: snapshot.tags,
          items: snapshot.items,
          creatorName: authedUser.name,
        },
        {
          onWaking: () => {
            if (isMountedRef.current) setWaking(true);
          },
        }
      );

      if (!isMountedRef.current) return;

      const isCurrentDraft =
        draftRevisionRef.current === snapshot.revision &&
        packSignatureRef.current === snapshot.packSignature;

      if (result.error || !result.kit) {
        if (isCurrentDraft) {
          setPublishError(result.error || 'Could not publish kit.');
        }
        return;
      }

      playSuccessPop();
      onPublished?.(result.kit);
      setPublishedResult({
        kit: result.kit,
        shareUrl: `${window.location.origin}/kit/${result.kit.slug}`,
        packSignature: snapshot.packSignature,
        draftVersion: snapshot.revision,
      });

      if (!isCurrentDraft) {
        setStaleNotice({
          title: result.kit.title,
          slug: result.kit.slug,
        });
      }
    } finally {
      if (isMountedRef.current) {
        setPublishing(false);
        setWaking(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (savedStickers.length === 0 || publishing || activePublished) return;
    const trimmedTitle = kitTitle.trim();
    if (trimmedTitle.length < 2) {
      setPublishError('Enter a kit title (at least 2 characters).');
      titleRef.current?.focus();
      return;
    }

    const snapshot = {
      title: trimmedTitle,
      desc: kitDesc.trim().slice(0, DESCRIPTION_LIMIT),
      tags: selectedTags,
      items: packItems,
      revision: draftRevisionRef.current,
      packSignature: packSignatureRef.current,
    };

    if (!user) {
      onRequireAuth(
        'Sign in to publish your sticker pack as a permanent shareable link.',
        (authedUser) => {
          void executePublish(authedUser, snapshot);
        }
      );
      return;
    }

    void executePublish(user, snapshot);
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    const copiedUrl = shareUrl;
    const ok = await copyToClipboard(copiedUrl);
    if (!isMountedRef.current) return;
    if (!ok) {
      setCopyFailed(true);
      return;
    }
    setCopyFailed(false);
    playSuccessPop();
    setCopiedState(copiedUrl);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedState((prev) => (prev === copiedUrl ? null : prev));
      copyTimerRef.current = null;
    }, 1800);
  };

  // Adaptive tile density so 1-4, 5-6, or 7+ stickers fill the right stage cleanly without gaps
  const gridLayout =
    savedStickers.length <= 4
      ? {
          cols: 'grid-cols-2',
          tileHeight: 'h-40',
          stickerSize: 82,
        }
      : savedStickers.length <= 6
        ? {
            cols: 'grid-cols-2 sm:grid-cols-3',
            tileHeight: 'h-36',
            stickerSize: 74,
          }
        : {
            cols: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4',
            tileHeight: 'h-[7.25rem]',
            stickerSize: 66,
          };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 focus:outline-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={() => !publishing && onClose()}
        className="fixed inset-0 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm"
      />

      {/* Balanced 1.5x Auto-Fitted Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl shadow-slate-950/20 dark:shadow-black/75"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E7EC] dark:border-neutral-800/80 px-6 py-4">
          <div>
            <h2
              id={titleId}
              className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white"
            >
              Share this kit
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-neutral-400">
              Name it, pick up to 3 vibes, and click any sticker to adjust its finish or color.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={publishing}
            aria-label="Close share dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#181818] text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white active:scale-[0.96] transition-all cursor-pointer disabled:opacity-60"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Balanced 2-Column Body */}
        <div className="min-h-0 flex-1 overflow-y-auto studio-scrollbar lg:grid lg:grid-cols-12 lg:overflow-hidden">
          {/* Left Column: Kit Info + Selected Sticker Finish & Color Controls */}
          <form
            id={formId}
            onSubmit={handleSubmit}
            className="flex flex-col p-6 lg:col-span-5 lg:min-h-0 lg:overflow-y-auto studio-scrollbar lg:border-r border-b lg:border-b-0 border-[#E4E7EC] dark:border-neutral-800/80"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="publish-kit-title"
                  className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                >
                  Kit title
                </label>
                <input
                  ref={titleRef}
                  id="publish-kit-title"
                  type="text"
                  required
                  disabled={publishing}
                  maxLength={100}
                  value={kitTitle}
                  onChange={(e) => {
                    setKitTitle(e.target.value);
                    clearLink();
                  }}
                  placeholder="e.g. Fintech Dashboard Pack"
                  className={`mt-1.5 disabled:opacity-60 ${FIELD_CLASS}`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="publish-kit-desc"
                    className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                  >
                    Description
                  </label>
                  <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-neutral-400">
                    {kitDesc.length} / {DESCRIPTION_LIMIT}
                  </span>
                </div>
                <textarea
                  id="publish-kit-desc"
                  rows={2}
                  disabled={publishing}
                  maxLength={DESCRIPTION_LIMIT}
                  value={kitDesc}
                  onChange={(e) => {
                    setKitDesc(e.target.value.slice(0, DESCRIPTION_LIMIT));
                    clearLink();
                  }}
                  placeholder="What kind of project is this sticker set tuned for?"
                  className={`mt-1.5 resize-none studio-scrollbar disabled:opacity-60 ${FIELD_CLASS}`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    id={vibeHintId}
                    className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                  >
                    Vibe
                    <span className="ml-1.5 font-normal text-[#64748B] dark:text-neutral-400">
                      Pick up to {VIBE_LIMIT}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-neutral-400">
                    {selectedTags.length}/{VIBE_LIMIT}
                  </span>
                </div>
                <div
                  role="group"
                  aria-describedby={vibeHintId}
                  className="mt-2 flex flex-wrap gap-1.5"
                >
                  {KIT_VIBE_TAGS.map((tag) => {
                    const active = selectedTags.includes(tag);
                    const locked = atVibeLimit && !active;
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={active}
                        disabled={publishing || locked}
                        onClick={() => toggleVibeTag(tag)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all active:scale-[0.96] cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${
                          active
                            ? 'border-[#2563EB] dark:border-[#60A5FA] bg-[#2563EB]/10 dark:bg-[#3B82F6]/20 text-[#1D4ED8] dark:text-[#93C5FD]'
                            : 'border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] text-[#475569] dark:text-neutral-300 hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Sticker Finish & Color Controls */}
              {selectedSticker && selectedConfig && (
                <div className="border-t border-[#E4E7EC] dark:border-neutral-800/80 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      style={{ backgroundColor: selectedConfig.accentColor }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15 dark:border-white/25"
                    />
                    <span className="font-display text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                      {selectedSticker.name}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-neutral-400">
                      · {FINISH_LABELS[selectedConfig.finish]}
                    </span>
                  </div>

                  {isStickerModified && (
                    <button
                      type="button"
                      disabled={publishing}
                      onClick={handleResetSticker}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                  {/* Homepage-matched Finish Pills with Orb Indicators */}
                  <div
                    role="group"
                    aria-label={`Finish for ${selectedSticker.name}`}
                    className="inline-flex items-center gap-0.5 rounded-full border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] p-1"
                  >
                    {FINISH_OPTIONS.map((opt) => {
                      const active = selectedConfig.finish === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={publishing}
                          aria-pressed={active}
                          onClick={() => {
                            playFinishTick(opt.id);
                            patchSelectedConfig({ finish: opt.id });
                          }}
                          className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                            active
                              ? 'text-[#0F172A] dark:text-neutral-950'
                              : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="publish-kit-finish-pill"
                              transition={{
                                type: 'spring',
                                stiffness: 460,
                                damping: 34,
                              }}
                              className="absolute inset-0 rounded-full bg-white dark:bg-white shadow-2xs"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            style={opt.orbStyle}
                            className="relative z-10 h-2.5 w-2.5 rounded-full"
                          />
                          <span className="relative z-10">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Curated Color Swatches + Circular Custom Color Picker */}
                  <div
                    role="group"
                    aria-label={`Accent color for ${selectedSticker.name}`}
                    className="flex items-center gap-1.5"
                  >
                    {CURATED_SWATCHES.map((swatch) => {
                      const active =
                        selectedConfig.accentColor.toLowerCase() ===
                        swatch.hex.toLowerCase();
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          disabled={publishing}
                          title={swatch.name}
                          aria-label={`Set ${selectedSticker.name} color to ${swatch.name}`}
                          aria-pressed={active}
                          onClick={() => {
                            playFinishTick('neutral');
                            patchSelectedConfig({ accentColor: swatch.hex });
                          }}
                          style={{ backgroundColor: swatch.hex }}
                          className={`h-5 w-5 rounded-full border-2 transition-transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            active
                              ? 'scale-115 border-[#0F172A] dark:border-white ring-2 ring-[#2563EB]/35 dark:ring-[#60A5FA]/45'
                              : 'border-[#CBD5E1] dark:border-neutral-600 hover:scale-110'
                          }`}
                        />
                      );
                    })}

                    <label
                      title="Custom accent color"
                      className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform focus-within:ring-2 focus-within:ring-[#2563EB] dark:focus-within:ring-[#60A5FA] focus-within:ring-offset-1 ${
                        publishing
                          ? 'opacity-50 cursor-not-allowed'
                          : 'cursor-pointer'
                      } ${
                        isCustomColor
                          ? 'scale-115 border-[#0F172A] dark:border-white ring-2 ring-[#2563EB]/35 dark:ring-[#60A5FA]/45'
                          : `border-[#CBD5E1] dark:border-neutral-600 ${publishing ? '' : 'hover:scale-110'}`
                      }`}
                      style={
                        isCustomColor
                          ? { backgroundColor: selectedConfig.accentColor }
                          : {
                              background:
                                'conic-gradient(from 0deg, #ff5a52, #f7c631, #22c55e, #3b55e6, #ff6b8a, #ff5a52)',
                            }
                      }
                    >
                      <input
                        type="color"
                        disabled={publishing}
                        aria-label={`Pick custom color for ${selectedSticker.name}`}
                        value={
                          isValidHex(selectedConfig.accentColor)
                            ? selectedConfig.accentColor
                            : '#3B55E6'
                        }
                        onChange={(e) =>
                          patchSelectedConfig({
                            accentColor: e.target.value.toUpperCase(),
                          })
                        }
                        className="sr-only"
                      />
                      {!isCustomColor && (
                        <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-white/90 dark:bg-[#161616]/90 text-[#0F172A] dark:text-white">
                          <Plus
                            className="h-2 w-2"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            )}
            </div>

            <AnimatePresence initial={false}>
              {publishError && (
                <motion.div
                  key="publish-error-banner"
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{
                    height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    marginTop: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.2 },
                  }}
                  className="overflow-hidden"
                >
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#FECACA] dark:border-red-900/50 bg-[#FEF2F2] dark:bg-red-950/35 px-3.5 py-2.5 text-xs text-[#B91C1C] dark:text-red-300"
                  >
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{publishError}</span>
                  </div>
                </motion.div>
              )}

              {shareUrl && (
                <motion.div
                  key="share-url-banner"
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{
                    height: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    marginTop: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.24, delay: 0.06, ease: 'easeOut' },
                  }}
                  className="overflow-hidden"
                >
                  <motion.div
                    role="status"
                    initial={{ y: 8, scale: 0.98 }}
                    animate={{ y: 0, scale: 1 }}
                    exit={{ y: 4, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 space-y-2.5"
                  >
                    <span className="sr-only" aria-live="polite">
                      {copied ? 'Shareable link copied to clipboard.' : ''}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                        Link ready to share
                      </span>
                      {publishedKit && (
                        <Link
                          href={`/kit/${publishedKit.slug}`}
                          prefetch={true}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#141414] px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:text-emerald-300 border border-emerald-600/30 hover:bg-emerald-50 dark:hover:bg-[#1D1D1D] transition-colors"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        aria-label="Generated shareable kit URL"
                        value={shareUrl}
                        onFocus={(e) => e.currentTarget.select()}
                        className="min-w-0 flex-1 rounded-lg border border-emerald-500/35 bg-white dark:bg-[#121212] px-3 py-1.5 font-mono text-xs text-emerald-950 dark:text-emerald-100 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => void handleCopy()}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700 active:scale-[0.97] transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    {copyFailed && (
                      <p
                        role="status"
                        className="text-[11px] text-amber-800 dark:text-amber-300"
                      >
                        Could not copy automatically — select the link above and
                        press Ctrl/Cmd+C.
                      </p>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {!shareUrl && staleNotice && (
                <motion.div
                  key="stale-publish-banner"
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{
                    height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    marginTop: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.2 },
                  }}
                  className="overflow-hidden"
                >
                  <div
                    role="status"
                    className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-200"
                  >
                    <span>
                      Published &ldquo;{staleNotice.title}&rdquo; before your
                      latest changes. Create link again for the updated pack.
                    </span>
                    <Link
                      href={`/kit/${staleNotice.slug}`}
                      prefetch={true}
                      onClick={onClose}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white dark:bg-[#141414] px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:text-emerald-300 border border-emerald-600/30 hover:bg-emerald-50 dark:hover:bg-[#1D1D1D] transition-colors"
                    >
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Right Column: Pure Sticker Gallery */}
          <aside className="flex flex-col bg-[#F8FAFC]/80 dark:bg-[#161616]/75 p-6 lg:col-span-7 lg:min-h-0 lg:overflow-y-auto studio-scrollbar">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-neutral-200">
                  In this kit
                </span>
                <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                  {savedStickers.length}{' '}
                  {savedStickers.length === 1 ? 'sticker' : 'stickers'}
                </span>
              </div>
              {savedStickers.length > 0 && (
                <span className="text-[11px] text-[#64748B] dark:text-neutral-500">
                  Click a sticker to customize
                </span>
              )}
            </div>

            {savedStickers.length > 0 ? (
              <ul
                className={`mt-3.5 grid max-h-[24rem] ${gridLayout.cols} gap-3 overflow-y-auto overscroll-contain studio-scrollbar p-0.5`}
              >
                {savedStickers.map((sticker) => {
                  const cfg = mergeWithDefaults(
                    sticker,
                    customConfigs[sticker.id]
                  );
                  const isSelected = selectedSticker?.id === sticker.id;
                  return (
                    <li key={sticker.id}>
                      <button
                        type="button"
                        onClick={() => {
                          playClickPop(0.65);
                          setSelectedStickerId(sticker.id);
                        }}
                        aria-pressed={isSelected}
                        aria-label={`Customize ${sticker.name}`}
                        className={`group relative flex ${gridLayout.tileHeight} w-full flex-col items-center justify-center rounded-xl border px-2.5 pb-2.5 pt-3 transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isSelected
                            ? 'border-[#2563EB] dark:border-[#60A5FA] bg-white dark:bg-[#1F1F1F] ring-2 ring-[#2563EB]/20 dark:ring-[#60A5FA]/25 shadow-xs'
                            : 'border-[#E2E8F0] dark:border-neutral-800/90 bg-white/85 dark:bg-[#1B1B1B] hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:bg-white dark:hover:bg-[#202020]'
                        }`}
                      >
                        <div className="flex flex-1 items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
                          <StickerRenderer
                            sticker={sticker}
                            instanceId={`kit-modal-${sticker.id}`}
                            config={{
                              ...cfg,
                              size: gridLayout.stickerSize,
                              trigger: sticker.isStatic
                                ? 'paused'
                                : cfg.trigger,
                            }}
                          />
                        </div>

                        <div className="mt-1.5 flex w-full items-center justify-center gap-1.5">
                          <span
                            style={{ backgroundColor: cfg.accentColor }}
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span className="truncate text-[11px] font-medium text-[#334155] dark:text-neutral-300">
                            {sticker.name}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-4 flex flex-1 min-h-[14rem] flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] dark:border-neutral-800 px-6 py-10 text-center">
                <p className="font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                  No stickers saved yet
                </p>
                <p className="mt-1 max-w-xs text-xs text-[#64748B] dark:text-neutral-400">
                  Bookmark stickers from the Stickerbook to share them as a kit.
                </p>
                <Link
                  href="/stickerbook"
                  prefetch={true}
                  onClick={onClose}
                  className="mt-4 inline-flex items-center rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 transition-colors"
                >
                  Open Stickerbook
                </Link>
              </div>
            )}
          </aside>
        </div>

        {/* Clean Footer */}
        <div
          className={`flex flex-wrap items-center gap-2.5 border-t border-[#E4E7EC] dark:border-neutral-800/80 bg-[#F8FAFC] dark:bg-[#101010] px-6 py-3.5 ${
            onManagePack ? 'justify-between' : 'justify-end'
          }`}
        >
          {onManagePack && (
            <button
              type="button"
              onClick={() => {
                playClickPop(0.75);
                skipRestoreFocusRef.current = true;
                onManagePack();
              }}
              disabled={publishing}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3.5 text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <FolderHeart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Manage / Export Pack</span>
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={publishing}
              className="inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-medium text-[#475569] dark:text-neutral-300 hover:bg-[#E2E8F0]/60 dark:hover:bg-[#1E1E1E] hover:text-[#0F172A] dark:hover:text-white active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form={formId}
              disabled={
                publishing ||
                savedStickers.length === 0 ||
                Boolean(activePublished)
              }
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer whitespace-nowrap"
            >
              {publishing ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                  <span>{waking ? 'Waking backend...' : 'Publishing...'}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Create link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
