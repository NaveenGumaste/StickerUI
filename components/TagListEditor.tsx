'use client';

import React, { useId, useState } from 'react';
import { Plus, X } from 'lucide-react';

interface TagListEditorProps {
  label: string;
  helperText: string;
  placeholder: string;
  items: string[];
  suggestions: readonly string[];
  maxItems?: number;
  onChange: (next: string[]) => void;
}

export function TagListEditor({
  label,
  helperText,
  placeholder,
  items,
  suggestions,
  maxItems = 12,
  onChange,
}: TagListEditorProps) {
  const inputId = useId();
  const [draft, setDraft] = useState('');

  const normalizedSet = new Set(items.map((item) => item.toLowerCase()));
  const atLimit = items.length >= maxItems;

  const addItem = (raw: string) => {
    const clean = raw.trim().replace(/\s+/g, ' ').slice(0, 36);
    if (!clean || atLimit) return;
    if (normalizedSet.has(clean.toLowerCase())) {
      setDraft('');
      return;
    }
    onChange([...items, clean]);
    setDraft('');
  };

  const removeItem = (target: string) => {
    onChange(items.filter((item) => item !== target));
  };

  const remainingSuggestions = suggestions.filter(
    (s) => !normalizedSet.has(s.toLowerCase())
  );

  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[#0F172A] dark:text-neutral-100"
        >
          {label}
        </label>
        <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
          {items.length} / {maxItems}
        </span>
      </div>

      <p className="text-xs text-[#64748B] dark:text-neutral-400">
        {helperText}
      </p>

      <div className="flex items-center gap-2">
        <input
          id={inputId}
          type="text"
          value={draft}
          disabled={atLimit}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addItem(draft);
            }
          }}
          placeholder={atLimit ? `Maximum ${maxItems} added` : placeholder}
          className="h-10 flex-1 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 disabled:opacity-60"
        />
        <button
          type="button"
          disabled={atLimit || !draft.trim()}
          onClick={() => addItem(draft)}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-0.5">
          {items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => removeItem(item)}
              aria-label={`Remove ${item}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-700 bg-[#F8FAFC] dark:bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-[#0F172A] dark:text-neutral-100 hover:border-[#DC2626]/50 hover:text-[#DC2626] dark:hover:text-red-400 transition-colors cursor-pointer"
            >
              <span>{item}</span>
              <X className="h-3 w-3 opacity-70" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      {!atLimit && remainingSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1">
          <span className="text-xs text-[#64748B] dark:text-neutral-500">
            Quick add:
          </span>
          {remainingSuggestions.slice(0, 6).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addItem(suggestion)}
              className="text-xs font-medium text-[#475569] dark:text-neutral-400 hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
