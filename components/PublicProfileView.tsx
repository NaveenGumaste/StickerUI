'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Globe,
  Layers,
  Lock,
  Pencil,
  UserRound,
} from 'lucide-react';
import { useStudio } from './StudioProvider';
import { AvatarPortrait } from './AvatarPortrait';
import { StickerRenderer } from './StickerRenderer';
import { getAvatarPreset } from '@/lib/avatars';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { mergeWithDefaults } from '@/lib/stickers/types';
import type { StickerCanvas, StickerKit } from '@/lib/data-service';
import {
  getProfileByHandle,
  listCreatorPublicWork,
  type UserProfile,
} from '@/lib/profile-service';

interface PublicProfileViewProps {
  handle: string;
}

function formatLinkLabel(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

const STICKER_MAP = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

export function PublicProfileView({ handle }: PublicProfileViewProps) {
  const { user, profile: ownProfile } = useStudio();
  const [creator, setCreator] = useState<UserProfile | null>(null);
  const [kits, setKits] = useState<StickerKit[]>([]);
  const [canvases, setCanvases] = useState<StickerCanvas[]>([]);
  const [loadedHandle, setLoadedHandle] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const loading = loadedHandle !== handle;

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const fetched = await getProfileByHandle(handle);
        if (cancelled) return;
        setCreator(fetched);

        if (fetched) {
          const work = await listCreatorPublicWork(fetched.ownerId);
          if (cancelled) return;
          setKits(work.kits);
          setCanvases(work.canvases);
        } else {
          setKits([]);
          setCanvases([]);
        }
      } finally {
        if (!cancelled) setLoadedHandle(handle);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [handle]);

  const isOwner = Boolean(
    user &&
      creator &&
      (user.id === creator.ownerId || ownProfile?.handle === creator.handle)
  );

  const isHiddenPrivate = Boolean(creator && !creator.isPublic && !isOwner);

  const avatarPreset = useMemo(
    () => getAvatarPreset(creator?.avatarId),
    [creator?.avatarId]
  );

  const metadataItems = useMemo(() => {
    if (!creator) return [];
    const list: string[] = [];
    if (creator.age !== null) list.push(`Age ${creator.age}`);
    if (creator.pronouns) list.push(creator.pronouns);
    if (creator.gender && creator.gender !== 'Prefer not to say') {
      list.push(creator.gender);
    }
    if (creator.location) list.push(creator.location);
    return list;
  }, [creator]);

  const safeLinks = useMemo(() => {
    if (!creator) return { website: '', github: '', medium: '' };
    const safeHttps = (raw: string) => {
      try {
        const parsed = new URL(raw);
        return parsed.protocol === 'https:' ? parsed.toString().replace(/\/$/, '') : '';
      } catch {
        return '';
      }
    };
    return {
      website: safeHttps(creator.websiteUrl),
      github: safeHttps(creator.githubUrl),
      medium: safeHttps(creator.mediumUrl),
    };
  }, [creator]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-5 w-32 rounded bg-[#E2E8F0] dark:bg-neutral-800 animate-pulse" />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-10 w-64 rounded-lg bg-[#E2E8F0] dark:bg-neutral-800 animate-pulse" />
            <div className="h-5 w-80 rounded bg-[#E2E8F0]/75 dark:bg-neutral-800/75 animate-pulse" />
            <div className="h-24 w-full rounded-xl bg-[#E2E8F0]/60 dark:bg-neutral-800/60 animate-pulse" />
          </div>
          <div className="lg:col-span-5 aspect-square max-w-[340px] w-full rounded-2xl bg-[#E2E8F0] dark:bg-neutral-800 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!creator || isHiddenPrivate) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] text-[#64748B] dark:text-neutral-400">
          {isHiddenPrivate ? (
            <Lock className="h-6 w-6" aria-hidden="true" />
          ) : (
            <UserRound className="h-6 w-6" aria-hidden="true" />
          )}
        </div>
        <h1 className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
          {isHiddenPrivate
            ? 'This creator profile is private'
            : 'Creator profile not found'}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
          {isHiddenPrivate
            ? `The owner of @${handle} has chosen to keep their profile card private.`
            : `No public StickerUI creator exists at /u/${handle} yet.`}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/profile"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors"
          >
            Create Your Profile
          </Link>
          <Link
            href="/community"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#1E1E1E] transition-colors"
          >
            Browse Community
          </Link>
        </div>
      </div>
    );
  }

  const hasDetailsBand =
    creator.hobbies.length > 0 ||
    creator.skills.length > 0 ||
    creator.favoriteTools.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/community"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Community</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share Profile</span>
              </>
            )}
          </button>

          {isOwner && (
            <Link
              href="/profile"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-xs font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Profile</span>
            </Link>
          )}
        </div>
      </div>

      {/* Owner-only Private Banner */}
      {!creator.isPublic && isOwner && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 py-2.5 text-xs text-[#475569] dark:text-neutral-300">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Private preview — only you can view this page until you enable
            public visibility in your profile settings.
          </span>
        </div>
      )}

      {/* Split Editorial Hero */}
      <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="font-mono text-xs text-[#64748B] dark:text-neutral-400">
              @{creator.handle}
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              Avatar: {avatarPreset.name}
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] dark:text-white [text-wrap:balance]">
              {creator.fullName || creator.handle}
            </h1>
            {creator.roleTitle && (
              <p className="mt-2 text-lg font-medium text-[#334155] dark:text-neutral-300">
                {creator.roleTitle}
              </p>
            )}
          </div>

          {/* Unboxed Metadata Row */}
          {metadataItems.length > 0 && (
            <p className="text-sm text-[#475569] dark:text-neutral-400">
              {metadataItems.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="mx-2 opacity-50">
                      ·
                    </span>
                  )}
                  <span className={item.startsWith('Age ') ? 'tabular-nums' : ''}>
                    {item}
                  </span>
                </React.Fragment>
              ))}
            </p>
          )}

          {creator.bio && (
            <p className="max-w-2xl text-base leading-relaxed text-[#334155] dark:text-neutral-300">
              {creator.bio}
            </p>
          )}

          {/* Verified External Links (.com, GitHub, Medium) */}
          {(safeLinks.website || safeLinks.github || safeLinks.medium) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {safeLinks.website && (
                <a
                  href={safeLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{formatLinkLabel(safeLinks.website)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {safeLinks.github && (
                <a
                  href={safeLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#1F1F1F] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              )}

              {safeLinks.medium && (
                <a
                  href={safeLinks.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#1F1F1F] transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Medium</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Large Framed 1:1 3D Animated Portrait */}
        <div className="lg:col-span-5 flex justify-start lg:justify-end">
          <div
            style={{ backgroundColor: avatarPreset.backdrop }}
            className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-neutral-800 shadow-sm"
          >
            <AvatarPortrait
              avatarId={creator.avatarId}
              fallbackLabel={creator.fullName}
              fill
              priority
              sizes="(max-width: 1024px) 340px, 340px"
            />
          </div>
        </div>
      </section>

      {/* 3-Column Editorial Interests, Skills & Tools Band */}
      {hasDetailsBand && (
        <section
          aria-label="Hobbies, creative skills, and favorite tools"
          className="mt-14 pt-10 border-t border-[#E2E8F0] dark:border-neutral-800 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
              Hobbies
            </h2>
            {creator.hobbies.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-[#475569] dark:text-neutral-300">
                {creator.hobbies.map((hobby) => (
                  <li
                    key={hobby}
                    className="border-b border-[#F1F5F9] dark:border-neutral-800/80 pb-2 last:border-b-0 last:pb-0"
                  >
                    {hobby}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[#94A3B8] dark:text-neutral-500">
                None listed yet.
              </p>
            )}
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
              Creative Skills
            </h2>
            {creator.skills.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-[#475569] dark:text-neutral-300">
                {creator.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-[#F1F5F9] dark:border-neutral-800/80 pb-2 last:border-b-0 last:pb-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[#94A3B8] dark:text-neutral-500">
                None listed yet.
              </p>
            )}
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
              Favorite Tools
            </h2>
            {creator.favoriteTools.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-[#475569] dark:text-neutral-300">
                {creator.favoriteTools.map((tool) => (
                  <li
                    key={tool}
                    className="border-b border-[#F1F5F9] dark:border-neutral-800/80 pb-2 last:border-b-0 last:pb-0"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[#94A3B8] dark:text-neutral-500">
                None listed yet.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Published Sticker Kits & Canvases Showcase */}
      {(kits.length > 0 || canvases.length > 0) && (
        <section
          aria-labelledby="creator-work-heading"
          className="mt-14 pt-10 border-t border-[#E2E8F0] dark:border-neutral-800 space-y-6"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="creator-work-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white"
            >
              Published StickerUI Work
            </h2>
            <p className="font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
              {kits.length} {kits.length === 1 ? 'kit' : 'kits'} ·{' '}
              {canvases.length}{' '}
              {canvases.length === 1 ? 'canvas' : 'canvases'}
            </p>
          </div>

          {kits.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {kits.map((kit) => (
                <Link
                  key={kit.id}
                  href={`/kit/${kit.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] p-5 hover:border-[#2563EB]/60 dark:hover:border-[#60A5FA]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 min-h-[60px]">
                      {kit.items.slice(0, 4).map((item, idx) => {
                        const def = STICKER_MAP.get(item.stickerId);
                        if (!def) return null;
                        return (
                          <div
                            key={`${kit.id}-${item.stickerId}-${idx}`}
                            className="shrink-0"
                          >
                            <StickerRenderer
                              sticker={def}
                              config={mergeWithDefaults(def, {
                                accentColor: item.color,
                                finish: item.finish,
                                peel: false,
                                trigger: 'paused',
                                size: 48,
                              })}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                      {kit.title}
                    </h3>
                    {kit.description && (
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-neutral-400 line-clamp-2">
                        {kit.description}
                      </p>
                    )}
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#F1F5F9] dark:border-neutral-800 font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                    {kit.items.length} stickers · {kit.remixCount} remixes
                  </p>
                </Link>
              ))}
            </div>
          )}

          {canvases.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {canvases.map((canvas) => (
                <Link
                  key={canvas.id}
                  href={`/studio/${canvas.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] px-4 py-3.5 hover:border-[#2563EB]/60 dark:hover:border-[#60A5FA]/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Layers
                      className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">
                        {canvas.title}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                        {canvas.items.length} placements · {canvas.template}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
