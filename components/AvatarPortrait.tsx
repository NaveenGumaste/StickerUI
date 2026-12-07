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
  sizes?: string;
  className?: string;
}

export function AvatarPortrait({
  avatarId,
  fallbackLabel,
  size = 64,
  fill = false,
  priority = false,
  sizes,
  className = '',
}: AvatarPortraitProps) {
  const preset = getAvatarPreset(avatarId);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === preset.src;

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
        <Image
          src={preset.src}
          alt={preset.alt}
          fill
          priority={priority}
          sizes={sizes || '(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px'}
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(preset.src)}
          className="object-cover"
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
      <Image
        src={preset.src}
        alt={preset.alt}
        width={size}
        height={size}
        priority={priority}
        sizes={sizes || `${size}px`}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(preset.src)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
