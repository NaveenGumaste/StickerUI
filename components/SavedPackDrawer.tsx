'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, SlidersHorizontal, Trash2, X } from 'lucide-react';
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
import { StickerRenderer } from './StickerRenderer';

interface SavedPackDrawerProps {
  open: boolean;
  savedStickers: StickerDefinition[];
  customConfigs: Record<string, StickerConfig>;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onInspect: (sticker: StickerDefinition) => void;
}

export function SavedPackDrawer({
  open,
  savedStickers,
  customConfigs,
  onClose,
  onRemove,
  onClearAll,
  onInspect,
}: SavedPackDrawerProps) {
  const [copiedBundle, setCopiedBundle] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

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

  const handleCopyBundle = async () => {
    if (!bundleCode) return;
    try {
      await navigator.clipboard.writeText(bundleCode);
      setCopiedBundle(true);
      window.setTimeout(() => setCopiedBundle(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = bundleCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedBundle(true);
      window.setTimeout(() => setCopiedBundle(false), 1800);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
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
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/55 dark:bg-black/75 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E4E7EC] dark:border-neutral-800 px-6 py-4">
              <div>
                <h2
                  id="saved-pack-title"
                  className="font-display text-lg font-bold text-[#0F172A] dark:text-white"
                >
                  Saved Sticker Pack
                </h2>
                <p className="text-xs text-[#64748B] dark:text-neutral-400 tabular-nums">
                  {savedStickers.length} saved{' '}
                  {savedStickers.length === 1 ? 'sticker' : 'stickers'}
                  {savedStickers.length > 0 ? ` · ${bundleSize} React bundle` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Saved Pack"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedStickers.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <p className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
                    Your sticker pack is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#64748B] dark:text-neutral-400">
                    Bookmark stickers from the Stickerbook to collect a project
                    set and export them together as one React file.
                  </p>
                  <Link
                    href="/stickerbook"
                    onClick={onClose}
                    className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors"
                  >
                    Open Stickerbook
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E7EC] dark:divide-neutral-800">
                  {savedStickers.map((sticker) => {
                    const cfg = mergeWithDefaults(
                      sticker,
                      customConfigs[sticker.id]
                    );
                    return (
                      <li
                        key={sticker.id}
                        className="flex items-center justify-between gap-4 py-4 first:pt-0"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1B1B1B]">
                            <StickerRenderer
                              sticker={sticker}
                              config={{ ...cfg, size: 52 }}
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
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {savedStickers.length > 0 && (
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
