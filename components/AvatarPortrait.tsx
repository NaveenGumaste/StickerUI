'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { getAvatarPreset } from '@/lib/avatars';

interface AvatarPortraitProps {
  avatarId?: string | null;
  fallbackLabel?: string;
  size?: number;
  fill?: boolean;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
  quality?: number;
  sizes?: string;
  className?: string;
}

export function AvatarPortrait({
  avatarId,
  fallbackLabel,
  size = 64,
  fill = false,
  priority = false,
  loading = 'lazy',
  quality = 78,
  sizes,
  className = '',
}: AvatarPortraitProps) {
  const preset = getAvatarPreset(avatarId);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const hasError = failedSrc === preset.src;
  const isLoaded = loadedSrc === preset.src;

  const initial = (fallbackLabel?.trim()[0] || preset.name[0] || 'S').toUpperCase();

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={preset.alt}
        style={{ backgroundColor: preset.backdrop }}
        className={`flex items-center justify-center font-display font-bold text-[#0F172A] select-none ${
          fill ? 'h-full w-full' : ''
        } ${className}`}
      >
        <span className={size <= 32 ? 'text-xs' : 'text-xl'}>{initial}</span>
      </div>
    );
  }

  if (fill) {
    return (
      <div
        style={{ backgroundColor: preset.backdrop }}
        className={`relative h-full w-full overflow-hidden ${className}`}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-pulse bg-white/25 dark:bg-black/15"
          />
        )}
        <Image
          src={preset.src}
          alt={preset.alt}
          fill
          priority={priority}
          loading={priority ? undefined : loading}
          quality={quality}
          decoding="async"
          sizes={sizes || '(max-width: 640px) 42vw, (max-width: 1024px) 22vw, 160px'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoadedSrc(preset.src)}
          onError={() => setFailedSrc(preset.src)}
          className={`object-cover transition-opacity duration-200 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: preset.backdrop,
      }}
      className={`relative shrink-0 overflow-hidden ${className}`}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-white/25 dark:bg-black/15"
        />
      )}
      <Image
        src={preset.src}
        alt={preset.alt}
        width={size}
        height={size}
        priority={priority}
        loading={priority ? undefined : loading}
        quality={quality}
        decoding="async"
        sizes={sizes || `${size}px`}
        referrerPolicy="no-referrer"
        onLoad={() => setLoadedSrc(preset.src)}
        onError={() => setFailedSrc(preset.src)}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
