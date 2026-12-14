'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bookmark,
  ChevronDown,
  ExternalLink,
  FolderKanban,
  Layers,
  LogIn,
  LogOut,
  Menu,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AuthUser } from '@/lib/data-service';
import type { UserProfile } from '@/lib/profile-service';
import type { ThemeMode } from './StudioProvider';
import { ScrollProgressBar } from './MotionPrimitives';
import { AnimatedThemeToggler } from './ui/animated-theme-toggler';
import { AvatarPortrait } from './AvatarPortrait';

interface NavbarProps {
  savedCount: number;
  theme: ThemeMode;
  soundEnabled: boolean;
  user: AuthUser | null;
  profile: UserProfile | null;
  onSetTheme: (next: ThemeMode) => void;
  onToggleSound: () => void;
  onOpenSavedPack: () => void;
  onOpenMyKits: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

const PRIMARY_NAV_LINKS = [
  { href: '/stickerbook', label: 'Stickerbook' },
  { href: '/studio', label: 'Studio' },
  { href: '/community', label: 'Community' },
] as const;

const MORE_NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/privacy', label: 'Privacy' },
] as const;

export function Navbar({
  savedCount,
  theme,
  soundEnabled,
  user,
  profile,
  onSetTheme,
  onToggleSound,
  onOpenSavedPack,
  onOpenMyKits,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const pathname = usePathname();
  const home = pathname === '/';
  const [accountOpen, setAccountOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (accountMenuRef.current && !accountMenuRef.current.contains(target)) {
        setAccountOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountOpen(false);
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isLinkActive = (href: string) => {
    if (href === '/community') {
      return pathname === '/community' || pathname.startsWith('/kit/');
    }
    if (href === '/studio') {
      return pathname === '/studio' || pathname.startsWith('/studio/');
    }
    return pathname === href;
  };

  const isMoreActive = MORE_NAV_LINKS.some((item) => isLinkActive(item.href));

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F172A] dark:hover:text-white hover:underline underline-offset-4 decoration-[#2563EB]/60 dark:decoration-[#60A5FA]/80 ${
      active
        ? 'text-[#0F172A] dark:text-white font-semibold'
        : 'text-[#475569] dark:text-neutral-400'
    }`;

  const displayName = profile?.fullName?.trim() || user?.name || '';
  const firstName =
    displayName.split(/\s+/)[0] || user?.email?.split('@')[0] || 'Account';
  const avatarInitial = (firstName[0] || 'S').toUpperCase();

  return (
    <header className={home ? 'su-nav sticky top-0 z-30' : 'sticky top-0 z-30 transition-colors'}>
      {home && <a className="su-skip" href="#top">Skip to content</a>}
      {!home && <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F8F9FA]/95 via-[#F8F9FA]/72 to-transparent dark:from-[#090909]/95 dark:via-[#090909]/72 dark:to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)]"
      />}
      <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          prefetch={true}
          onClick={() => setMobileOpen(false)}
          className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] rounded-sm"
        >
          {home && (
            <svg aria-hidden="true" width="38" height="38" viewBox="0 0 40 40" fill="none">
              <path d="M37 20A17 17 0 1 0 20 37c3 0 6-1 8-2l8-9c.7-2 1-4 1-6Z" fill="#3557ef" />
              <g transform="rotate(-12 20 20)" fill="white">
                <ellipse cx="15" cy="16" rx="1.8" ry="3.4" />
                <ellipse cx="24" cy="16" rx="1.8" ry="3.4" />
                <path d="M11 22c3 8 14 8 17 0" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </g>
              <path d="M26 36Q25 25 36.5 25L26 36Z" fill="#b6c7ff" />
            </svg>
          )}
          StickerUI
        </Link>

        {/* Zone 2: Concise single-line desktop nav links + More dropdown */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-3 lg:gap-6 text-sm font-medium"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className={navLinkClass(isLinkActive(item.href))}
            >
              {item.label}
            </Link>
          ))}

          <div ref={moreMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setMoreOpen((prev) => !prev);
                setAccountOpen(false);
              }}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] rounded-sm hover:text-[#0F172A] dark:hover:text-white ${
                isMoreActive || moreOpen
                  ? 'text-[#0F172A] dark:text-white font-semibold'
                  : 'text-[#475569] dark:text-neutral-400'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-44 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] p-1.5 shadow-xl shadow-slate-900/10 dark:shadow-black/60 z-40"
              >
                {MORE_NAV_LINKS.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={true}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1F1F1F] dark:text-white font-semibold'
                          : 'text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#202020]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Sound toggle + Theme switch + Auth/Account + Saved Pack + Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0" data-nav-tools>
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? 'Mute tactile sound effects'
                : 'Enable tactile sound effects'
            }
            title={
              soundEnabled
                ? 'Sound effects on (click to mute)'
                : 'Sound effects muted (click to enable)'
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white active:scale-[0.96] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX
                className="h-4 w-4 text-[#64748B] dark:text-neutral-400"
                aria-hidden="true"
              />
            )}
          </button>

          <AnimatedThemeToggler
            theme={theme}
            onThemeChange={onSetTheme}
            duration={460}
            variant="circle"
            aria-label={
              theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white active:scale-[0.96] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
          />

          {user ? (
            <div ref={accountMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen((prev) => !prev);
                  setMoreOpen(false);
                }}
                aria-expanded={accountOpen}
                aria-label={`Account menu for ${firstName}`}
                aria-haspopup="menu"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] pl-1.5 pr-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
              >
                {profile?.avatarId ? (
                  <AvatarPortrait
                    avatarId={profile.avatarId}
                    fallbackLabel={displayName}
                    size={24}
                    loading="eager"
                    className="rounded-md"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] dark:bg-white text-xs font-bold text-white dark:text-neutral-950">
                    {avatarInitial}
                  </span>
                )}
                <span className="max-w-[96px] truncate md:max-lg:hidden">{firstName}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#64748B] dark:text-neutral-400 transition-transform ${
                    accountOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] p-1.5 shadow-xl shadow-slate-900/10 dark:shadow-black/60 z-40"
                >
                  <div className="flex items-center gap-2.5 px-3 py-2 border-b border-[#F1F5F9] dark:border-neutral-800">
                    {profile?.avatarId ? (
                      <AvatarPortrait
                        avatarId={profile.avatarId}
                        fallbackLabel={displayName}
                        size={34}
                        loading="eager"
                        className="rounded-lg"
                      />
                    ) : (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111111] dark:bg-white text-xs font-bold text-white dark:text-neutral-950">
                        {avatarInitial}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                        {displayName || user.name}
                      </p>
                      <p className="text-[11px] text-[#64748B] dark:text-neutral-400 truncate">
                        {profile?.handle ? `@${profile.handle}` : user.email}
                      </p>
                    </div>
                  </div>

                  <div className="py-1">
                    <Link
                      href="/profile"
                      prefetch={true}
                      role="menuitem"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#202020] transition-colors"
                    >
                      <UserRound className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      My Profile
                    </Link>

                    {profile?.isPublic && profile.handle && (
                      <Link
                        href={`/u/${profile.handle}`}
                        prefetch={true}
                        role="menuitem"
                        onClick={() => setAccountOpen(false)}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#202020] transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        Public Creator Page
                      </Link>
                    )}

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountOpen(false);
                        onOpenMyKits();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#202020] transition-colors cursor-pointer"
                    >
                      <FolderKanban className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      My Kits
                    </button>

                    <Link
                      href="/studio"
                      prefetch={true}
                      role="menuitem"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#202020] transition-colors"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      My Canvases
                    </Link>
                  </div>

                  <div className="border-t border-[#F1F5F9] dark:border-neutral-800 pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountOpen(false);
                        onSignOut();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#202020] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              data-sign-in
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 text-sm font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
            >
              <LogIn className="h-3.5 w-3.5 text-[#475569] dark:text-neutral-400 md:max-lg:hidden" aria-hidden="true" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSavedPack}
            data-saved-pack aria-label={`Saved Pack (${savedCount})`}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909]"
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums max-[370px]:hidden">
              <span className="hidden sm:max-md:inline lg:inline">Saved </span>
              <span className={savedCount > 0 ? 'max-[460px]:hidden' : undefined}>Pack</span>
              {savedCount > 0 ? ` (${savedCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.96] transition-all cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Menu */}
      {mobileOpen && (
        <div data-mobile-panel className="md:hidden relative z-20 mx-4 mt-1 rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white/98 dark:bg-[#121212]/98 p-3 shadow-xl shadow-slate-900/10 dark:shadow-black/70 backdrop-blur-md">
          <nav aria-label="Mobile navigation" className="space-y-2.5">
            <div className="grid grid-cols-3 gap-1">
              {PRIMARY_NAV_LINKS.map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E1E1E] dark:text-white'
                        : 'text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#1B1B1B]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-[#F1F5F9] dark:border-neutral-800 pt-2">
              <p className="px-2 pb-1 text-[11px] font-medium text-[#64748B] dark:text-neutral-500">
                More
              </p>
              <div className="grid grid-cols-3 gap-1">
                {MORE_NAV_LINKS.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={true}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-lg px-2.5 py-1.5 text-center text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E1E1E] dark:text-white'
                          : 'text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#1B1B1B]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="mt-2.5 border-t border-[#F1F5F9] dark:border-neutral-800 pt-2.5 flex items-center justify-between gap-2">
            {user ? (
              <>
                <Link
                  href="/profile"
                  prefetch={true}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 min-w-0"
                >
                  {profile?.avatarId ? (
                    <AvatarPortrait
                      avatarId={profile.avatarId}
                      fallbackLabel={displayName}
                      size={32}
                      loading="eager"
                      className="rounded-lg"
                    />
                  ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111111] dark:bg-white text-xs font-bold text-white dark:text-neutral-950">
                      {avatarInitial}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                      {displayName || user.name}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-neutral-400 truncate">
                      Edit profile
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href="/profile"
                    prefetch={true}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-[#CBD5E1] dark:border-neutral-700 px-2.5 py-1.5 text-xs font-medium text-[#0F172A] dark:text-neutral-100"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenMyKits();
                    }}
                    className="rounded-lg border border-[#CBD5E1] dark:border-neutral-700 px-2.5 py-1.5 text-xs font-medium text-[#0F172A] dark:text-neutral-100 cursor-pointer"
                  >
                    Kits
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSignOut();
                    }}
                    className="rounded-lg px-2 py-1.5 text-xs font-medium text-[#64748B] dark:text-neutral-400 cursor-pointer"
                  >
                    Out
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] py-2 text-sm font-medium text-[#0F172A] dark:text-neutral-100 cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Sign In / Create Account
              </button>
            )}
          </div>
        </div>
      )}

      <ScrollProgressBar />
    </header>
  );
}
