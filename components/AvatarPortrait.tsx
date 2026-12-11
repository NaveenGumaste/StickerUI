'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  AVATAR_SPRITE,
  getAvatarPreset,
  getAvatarSpriteImageStyle,
  isAvatarSpriteLoaded,
  markAvatarSpriteLoaded,
  subscribeAvatarSpriteLoaded,
} from '@/lib/avatars';

interface AvatarPortraitProps {
  avatarId?: string | null;
  fallbackLabel?: string;
  size?: number;
  fill?: boolean;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
  quality?: number;
  sizes?: string;
  renderMode?: 'individual' | 'sprite';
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
  renderMode = 'individual',
  className = '',
}: AvatarPortraitProps) {
  const preset = getAvatarPreset(avatarId);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [spriteFailed, setSpriteFailed] = useState(false);
  const [spriteReady, setSpriteReady] = useState(() => isAvatarSpriteLoaded());

  const useSprite = renderMode === 'sprite' && !spriteFailed;

  useEffect(() => {
    if (!useSprite || spriteReady) return;
    return subscribeAvatarSpriteLoaded(() => {
      setSpriteReady(true);
    });
  }, [useSprite, spriteReady]);

  const hasError = !useSprite && failedSrc === preset.src;
  const isLoaded = useSprite ? spriteReady : loadedSrc === preset.src;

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

  if (useSprite) {
    const spriteStyle = getAvatarSpriteImageStyle(preset);
    const wrapperStyle = fill
      ? { backgroundColor: preset.backdrop }
      : {
          width: size,
          height: size,
          backgroundColor: preset.backdrop,
        };

    return (
      <div
        style={wrapperStyle}
        className={`relative overflow-hidden ${
          fill ? 'h-full w-full' : 'shrink-0'
        } ${className}`}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-pulse bg-white/25 dark:bg-black/15"
          />
        )}
        <Image
          src={AVATAR_SPRITE.src}
          alt={preset.alt}
          width={AVATAR_SPRITE.sheetWidth}
          height={AVATAR_SPRITE.sheetHeight}
          priority={priority}
          loading={priority ? undefined : loading}
          quality={AVATAR_SPRITE.quality}
          decoding="async"
          sizes={`${AVATAR_SPRITE.sheetWidth}px`}
          referrerPolicy="no-referrer"
          style={spriteStyle}
          onLoad={() => {
            markAvatarSpriteLoaded();
            setSpriteReady(true);
          }}
          onError={() => setSpriteFailed(true)}
          className={`pointer-events-none absolute max-w-none select-none transition-opacity duration-200 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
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
