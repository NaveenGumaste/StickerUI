'use client';

import React, { useMemo, useState } from 'react';
import { Check, Shuffle } from 'lucide-react';
import {
  AVATAR_PRESETS,
  AVATAR_VIBES,
  getAvatarPreset,
  type AvatarVibe,
} from '@/lib/avatars';
import { AvatarPortrait } from './AvatarPortrait';

interface AvatarPickerGridProps {
  selectedId: string;
  onSelect: (avatarId: string) => void;
}

export function AvatarPickerGrid({
  selectedId,
  onSelect,
}: AvatarPickerGridProps) {
  const [activeVibe, setActiveVibe] = useState<AvatarVibe>('All');

  const selectedPreset = useMemo(
    () => getAvatarPreset(selectedId),
    [selectedId]
  );

  const visibleAvatars = useMemo(() => {
    if (activeVibe === 'All') return AVATAR_PRESETS;
    return AVATAR_PRESETS.filter((preset) => preset.vibe === activeVibe);
  }, [activeVibe]);

  const handleRandomize = () => {
    const pool = AVATAR_PRESETS.filter((p) => p.id !== selectedId);
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onSelect(pick.id);
    if (activeVibe !== 'All' && pick.vibe !== activeVibe) {
      setActiveVibe('All');
    }
  };

  return (
    <section aria-labelledby="avatar-studio-heading" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="avatar-studio-heading"
            className="font-display text-xl font-semibold tracking-tight text-[#0F172A] dark:text-white"
          >
            3D Avatar Studio
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
            Choose from {AVATAR_PRESETS.length} modern 3D animated character
            headshots. Selected:{' '}
            <span className="font-medium text-[#0F172A] dark:text-neutral-100">
              {selectedPreset.name}
            </span>{' '}
            <span aria-hidden="true">·</span> {selectedPreset.archetype}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRandomize}
          className="inline-flex h-9 items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Surprise Me</span>
        </button>
      </div>

      {/* Interactive segmented vibe filter controls */}
      <div
        role="tablist"
        aria-label="Filter avatars by style"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[#161616] p-1 border border-[#E2E8F0] dark:border-neutral-800"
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
                  ? 'bg-white dark:bg-[#242424] text-[#0F172A] dark:text-white shadow-xs'
                  : 'text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {vibe}{' '}
              <span className="font-mono tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {/* 20-Avatar Grid */}
      <div
        role="radiogroup"
        aria-label="Choose a 3D animated avatar headshot"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3"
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
              onClick={() => onSelect(preset.id)}
              className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909] active:scale-[0.98] ${
                isSelected
                  ? 'border-[#2563EB] dark:border-[#60A5FA] bg-white dark:bg-[#161616] ring-2 ring-[#2563EB]/25 dark:ring-[#60A5FA]/30'
                  : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] hover:border-[#94A3B8] dark:hover:border-neutral-600'
              }`}
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <AvatarPortrait
                  avatarId={preset.id}
                  fill
                  sizes="(max-width: 640px) 44vw, (max-width: 1024px) 22vw, 150px"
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
    </section>
  );
}
