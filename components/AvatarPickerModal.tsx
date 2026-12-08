'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, Loader2, Shuffle, X } from 'lucide-react';
import {
  AVATAR_PRESETS,
  AVATAR_VIBES,
  getAvatarPreset,
  type AvatarVibe,
} from '@/lib/avatars';
import { AvatarPortrait } from './AvatarPortrait';

interface AvatarPickerModalProps {
  open: boolean;
  currentAvatarId: string;
  isSignedIn: boolean;
  saving: boolean;
  waking: boolean;
  error: string | null;
  onClose: () => void;
  onSave: (avatarId: string) => void;
}

export function AvatarPickerModal({
  open,
  currentAvatarId,
  isSignedIn,
  saving,
  waking,
  error,
  onClose,
  onSave,
}: AvatarPickerModalProps) {
  const [selectedId, setSelectedId] = useState(currentAvatarId);
  const [activeVibe, setActiveVibe] = useState<AvatarVibe>('All');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, saving, onClose]);

  const selectedPreset = useMemo(
    () => getAvatarPreset(selectedId),
    [selectedId]
  );

  const visibleAvatars = useMemo(() => {
    if (activeVibe === 'All') return AVATAR_PRESETS;
    return AVATAR_PRESETS.filter((preset) => preset.vibe === activeVibe);
  }, [activeVibe]);

  if (!open || typeof document === 'undefined') return null;

  const handleRandomize = () => {
    const pool = AVATAR_PRESETS.filter((p) => p.id !== selectedId);
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedId(pick.id);
    if (activeVibe !== 'All' && pick.vibe !== activeVibe) {
      setActiveVibe('All');
    }
  };

  const hasChanged = selectedId !== currentAvatarId;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-modal-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (!saving) onClose();
        }}
        className="fixed inset-0 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Panel */}
      <div className="relative z-10 flex max-h-[85dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl shadow-slate-950/20 dark:shadow-black/70">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-neutral-800 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3.5 min-w-0">
            <AvatarPortrait
              avatarId={selectedPreset.id}
              size={44}
              priority
              className="rounded-xl border border-[#E2E8F0] dark:border-neutral-700"
            />
            <div className="min-w-0">
              <h2
                id="avatar-modal-title"
                className="font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-white"
              >
                Choose Profile Picture
              </h2>
              <p className="text-xs text-[#64748B] dark:text-neutral-400 truncate">
                Selected:{' '}
                <span className="font-medium text-[#0F172A] dark:text-neutral-100">
                  {selectedPreset.name}
                </span>{' '}
                <span aria-hidden="true">·</span> {selectedPreset.archetype}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRandomize}
              disabled={saving}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] px-3 text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Surprise Me</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              aria-label="Close avatar picker"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#181818] text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Body with Theme-Matched Thin Scrollbar */}
        <div className="flex-1 overflow-y-auto overscroll-contain studio-scrollbar px-5 py-4 sm:px-6 space-y-4">
          {/* Style Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter avatars by style"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[#181818] p-1 border border-[#E2E8F0] dark:border-neutral-800"
          >
            {AVATAR_VIBES.map((vibe) => {
              const isActive = activeVibe === vibe;
              const count =
                vibe === 'All'
                  ? AVATAR_PRESETS.length
                  : AVATAR_PRESETS.filter((p) => p.vibe === vibe).length;
              return (
                <button
                  key={vibe}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveVibe(vibe)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-xs'
                      : 'text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {vibe}{' '}
                  <span className="font-mono tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 20 Modern 3D Portraits Grid */}
          <div
            role="radiogroup"
            aria-label="Choose a 3D animated avatar headshot"
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3"
          >
            {visibleAvatars.map((preset) => {
              const isSelected = preset.id === selectedPreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${preset.name}, ${preset.archetype}`}
                  disabled={saving}
                  onClick={() => setSelectedId(preset.id)}
                  className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212] active:scale-[0.98] disabled:opacity-60 ${
                    isSelected
                      ? 'border-[#2563EB] dark:border-[#60A5FA] bg-white dark:bg-[#181818] ring-2 ring-[#2563EB]/25 dark:ring-[#60A5FA]/30'
                      : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#161616] hover:border-[#94A3B8] dark:hover:border-neutral-600'
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden">
                    <AvatarPortrait
                      avatarId={preset.id}
                      fill
                      loading="lazy"
                      quality={75}
                      sizes="(max-width: 640px) 42vw, 144px"
                      className="transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                    />
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-sm"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>

                  <div className="px-2.5 py-2">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                      {preset.name}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-neutral-400 truncate">
                      {preset.archetype}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#151515] px-5 py-3.5 sm:px-6">
          {error && (
            <div
              role="alert"
              className="mb-3 flex items-center gap-2 rounded-lg border border-[#FCA5A5] dark:border-red-900/70 bg-[#FEF2F2] dark:bg-red-950/35 px-3 py-2 text-xs text-[#991B1B] dark:text-red-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-[#64748B] dark:text-neutral-400">
              {waking
                ? 'Waking database — saving your avatar…'
                : hasChanged
                  ? `Ready to switch to ${selectedPreset.name}`
                  : '20 modern 3D animated portraits'}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-700 bg-white dark:bg-[#1C1C1C] px-3.5 text-sm font-medium text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#242424] hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => onSave(selectedPreset.id)}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 disabled:opacity-50 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#151515]"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Saving…</span>
                  </>
                ) : (
                  <span>{isSignedIn ? 'Save' : 'Sign In & Save'}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
