'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Loader2,
  Lock,
  RotateCcw,
  Save,
  UserCheck,
} from 'lucide-react';
import { useStudio } from './StudioProvider';
import { AvatarPortrait } from './AvatarPortrait';
import { AvatarPickerGrid } from './AvatarPickerGrid';
import { TagListEditor } from './TagListEditor';
import { getAvatarPreset } from '@/lib/avatars';
import {
  createDefaultProfileDraft,
  GENDER_OPTIONS,
  HOBBY_SUGGESTIONS,
  normalizeGithubUrl,
  normalizeHandle,
  normalizeMediumUrl,
  normalizeWebsiteComUrl,
  SEED_PROFILES,
  SKILL_SUGGESTIONS,
  TOOL_SUGGESTIONS,
  upsertMyProfile,
  validateProfileInput,
  type ProfileFieldErrors,
  type UserProfile,
  type UserProfileInput,
} from '@/lib/profile-service';

function profileToInput(profile: UserProfile): UserProfileInput {
  return {
    handle: profile.handle,
    avatarId: profile.avatarId,
    fullName: profile.fullName,
    roleTitle: profile.roleTitle,
    bio: profile.bio,
    age: profile.age,
    gender: profile.gender,
    pronouns: profile.pronouns,
    location: profile.location,
    hobbies: [...profile.hobbies],
    skills: [...profile.skills],
    favoriteTools: [...profile.favoriteTools],
    websiteUrl: profile.websiteUrl,
    githubUrl: profile.githubUrl,
    mediumUrl: profile.mediumUrl,
    isPublic: profile.isPublic,
  };
}

function serializeDraft(input: UserProfileInput): string {
  return JSON.stringify({
    ...input,
    handle: normalizeHandle(input.handle),
  });
}

function formatLinkDisplay(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

const PRESET_GENDERS = new Set<string>(
  GENDER_OPTIONS.filter((opt) => opt !== 'Custom')
);

export function ProfileView() {
  const {
    user,
    authLoading,
    profile,
    profileLoading,
    setProfile,
    openAuthModal,
  } = useStudio();

  const initialDraft = useMemo(
    () => (profile ? profileToInput(profile) : createDefaultProfileDraft(user)),
    [profile, user]
  );

  if (authLoading || profileLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="h-9 w-56 rounded-lg bg-[#E2E8F0] dark:bg-neutral-800 animate-pulse" />
        <div className="mt-2 h-5 w-96 max-w-full rounded-md bg-[#E2E8F0]/70 dark:bg-neutral-800/70 animate-pulse" />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 xl:col-span-4 h-[520px] rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] animate-pulse" />
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            <div className="h-72 rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] animate-pulse" />
            <div className="h-80 rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212] animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  const hydrationKey = `${user?.id ?? 'guest'}::${profile?.updatedAt ?? 'none'}`;

  return (
    <ProfileEditorForm
      key={hydrationKey}
      user={user}
      profile={profile}
      initialDraft={initialDraft}
      setProfile={setProfile}
      openAuthModal={openAuthModal}
    />
  );
}

interface ProfileEditorFormProps {
  user: ReturnType<typeof useStudio>['user'];
  profile: UserProfile | null;
  initialDraft: UserProfileInput;
  setProfile: (next: UserProfile | null) => void;
  openAuthModal: ReturnType<typeof useStudio>['openAuthModal'];
}

function ProfileEditorForm({
  user,
  profile,
  initialDraft,
  setProfile,
  openAuthModal,
}: ProfileEditorFormProps) {
  const [draft, setDraft] = useState<UserProfileInput>(initialDraft);
  const [ageText, setAgeText] = useState<string>(
    initialDraft.age !== null ? String(initialDraft.age) : ''
  );
  const [genderSelect, setGenderSelect] = useState<string>(() => {
    if (!initialDraft.gender) return 'Prefer not to say';
    return PRESET_GENDERS.has(initialDraft.gender)
      ? initialDraft.gender
      : 'Custom';
  });
  const [customGender, setCustomGender] = useState<string>(() =>
    initialDraft.gender && !PRESET_GENDERS.has(initialDraft.gender)
      ? initialDraft.gender
      : ''
  );

  const [fieldErrors, setFieldErrors] = useState<ProfileFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [wakingNotice, setWakingNotice] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const isDirty = useMemo(() => {
    return serializeDraft(draft) !== serializeDraft(initialDraft);
  }, [draft, initialDraft]);

  const selectedAvatar = useMemo(
    () => getAvatarPreset(draft.avatarId),
    [draft.avatarId]
  );

  const previewMetaItems = useMemo(() => {
    const items: string[] = [];
    if (draft.age !== null) items.push(`Age ${draft.age}`);
    if (draft.pronouns.trim()) items.push(draft.pronouns.trim());
    if (draft.gender.trim() && draft.gender !== 'Prefer not to say') {
      items.push(draft.gender.trim());
    }
    if (draft.location.trim()) items.push(draft.location.trim());
    return items;
  }, [draft.age, draft.pronouns, draft.gender, draft.location]);

  const previewLinks = useMemo(() => {
    const web = normalizeWebsiteComUrl(draft.websiteUrl);
    const gh = normalizeGithubUrl(draft.githubUrl);
    const med = normalizeMediumUrl(draft.mediumUrl);
    return {
      website: !web.error ? web.url : '',
      github: !gh.error ? gh.url : '',
      medium: !med.error ? med.url : '',
    };
  }, [draft.websiteUrl, draft.githubUrl, draft.mediumUrl]);

  const updateField = <K extends keyof UserProfileInput>(
    key: K,
    value: UserProfileInput[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSavedAt(null);
    setFormError(null);
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ProfileFieldErrors];
        return next;
      });
    }
  };

  const handleAgeChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^\d]/g, '').slice(0, 3);
    setAgeText(digitsOnly);
    updateField('age', digitsOnly ? Number(digitsOnly) : null);
  };

  const handleGenderSelectChange = (value: string) => {
    setGenderSelect(value);
    if (value === 'Prefer not to say') {
      setCustomGender('');
      updateField('gender', '');
    } else if (value === 'Custom') {
      updateField('gender', customGender.trim());
    } else {
      setCustomGender('');
      updateField('gender', value);
    }
  };

  const handleLinkBlur = (key: 'websiteUrl' | 'githubUrl' | 'mediumUrl') => {
    const raw = draft[key];
    if (!raw.trim()) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      return;
    }

    const res =
      key === 'websiteUrl'
        ? normalizeWebsiteComUrl(raw)
        : key === 'githubUrl'
          ? normalizeGithubUrl(raw)
          : normalizeMediumUrl(raw);

    if (res.error) {
      setFieldErrors((prev) => ({ ...prev, [key]: res.error! }));
    } else {
      setDraft((prev) => ({ ...prev, [key]: res.url }));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const performSave = async (authedUser: NonNullable<typeof user>) => {
    const validation = validateProfileInput(draft);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setFormError('Please review the highlighted fields below.');
      return;
    }

    setSaving(true);
    setFormError(null);
    setFieldErrors({});
    setWakingNotice(false);

    try {
      const result = await upsertMyProfile(authedUser, validation.normalized, {
        onWaking: () => setWakingNotice(true),
      });

      if (result.error || !result.profile) {
        setFieldErrors(result.fieldErrors);
        setFormError(result.error || 'Could not save your profile.');
        return;
      }

      setProfile(result.profile);
      setDraft(profileToInput(result.profile));
      setAgeText(
        result.profile.age !== null ? String(result.profile.age) : ''
      );
      setSavedAt(Date.now());
    } finally {
      setSaving(false);
      setWakingNotice(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal({
        mode: 'signup',
        reason: 'Sign in or create an account to save your profile and 3D avatar.',
        onSuccess: (authedUser) => {
          void performSave(authedUser);
        },
      });
      return;
    }
    await performSave(user);
  };

  const handleDiscard = () => {
    setDraft(initialDraft);
    setAgeText(initialDraft.age !== null ? String(initialDraft.age) : '');
    if (!initialDraft.gender) {
      setGenderSelect('Prefer not to say');
      setCustomGender('');
    } else if (PRESET_GENDERS.has(initialDraft.gender)) {
      setGenderSelect(initialDraft.gender);
      setCustomGender('');
    } else {
      setGenderSelect('Custom');
      setCustomGender(initialDraft.gender);
    }
    setFieldErrors({});
    setFormError(null);
  };

  const publicHandle = normalizeHandle(profile?.handle || draft.handle);
  const canOpenPublicPage = Boolean(profile && profile.isPublic && profile.handle);

  const handleCopyProfileLink = async () => {
    if (!publicHandle) return;
    const url = `${window.location.origin}/u/${publicHandle}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-8 border-b border-[#E2E8F0] dark:border-neutral-800">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white [text-wrap:balance]">
            Creator Profile
          </h1>
          <p className="mt-2 text-base text-[#475569] dark:text-neutral-400">
            Personalize your StickerUI identity, pick a 3D animated character
            headshot, and connect your website, GitHub, and Medium links.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {canOpenPublicPage && (
            <Link
              href={`/u/${profile!.handle}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-4 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <span>View Public Page</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Sticky Live Creator Card Preview */}
        <aside
          aria-label="Live creator card preview"
          className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#121212]">
            {/* Tinted Portrait Backdrop Header */}
            <div
              style={{ backgroundColor: selectedAvatar.backdrop }}
              className="relative h-24 w-full transition-colors duration-200"
            />

            <div className="px-6 pb-6">
              {/* Avatar overlapping studio banner */}
              <div className="-mt-14 flex items-end justify-between gap-4">
                <div className="rounded-2xl border-4 border-white dark:border-[#121212] shadow-sm overflow-hidden">
                  <AvatarPortrait
                    avatarId={draft.avatarId}
                    fallbackLabel={draft.fullName || user?.name}
                    size={96}
                    priority
                    className="rounded-xl"
                  />
                </div>
                <span className="pb-1 font-mono text-xs text-[#64748B] dark:text-neutral-400">
                  {draft.isPublic ? 'Public card' : 'Private profile'}
                </span>
              </div>

              {/* Name, Role, Handle & Unboxed Metadata */}
              <div className="mt-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white [text-wrap:balance]">
                  {draft.fullName.trim() || user?.name || 'Your Name'}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#334155] dark:text-neutral-300">
                  {draft.roleTitle.trim() || 'Add your role or creative title'}
                </p>
                <p className="mt-1 font-mono text-xs text-[#64748B] dark:text-neutral-400">
                  @{publicHandle || 'your-handle'}
                </p>

                {previewMetaItems.length > 0 && (
                  <p className="mt-3 text-xs text-[#475569] dark:text-neutral-400 leading-relaxed">
                    {previewMetaItems.map((item, idx) => (
                      <React.Fragment key={item}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="mx-1.5 opacity-55">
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

                {draft.bio.trim() ? (
                  <p className="mt-3.5 text-sm leading-relaxed text-[#334155] dark:text-neutral-300">
                    {draft.bio.trim()}
                  </p>
                ) : (
                  <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8] dark:text-neutral-500 italic">
                    Write a short bio to introduce your work and interests.
                  </p>
                )}
              </div>

              {/* Verified Links */}
              <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-neutral-800 space-y-2">
                <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                  Links
                </p>
                {previewLinks.website || previewLinks.github || previewLinks.medium ? (
                  <div className="space-y-1.5">
                    {previewLinks.website && (
                      <a
                        href={previewLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg py-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Globe className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          <span className="truncate">
                            {formatLinkDisplay(previewLinks.website)}
                          </span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      </a>
                    )}
                    {previewLinks.github && (
                      <a
                        href={previewLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg py-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Github className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-neutral-200" aria-hidden="true" />
                          <span className="truncate">
                            {formatLinkDisplay(previewLinks.github)}
                          </span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      </a>
                    )}
                    {previewLinks.medium && (
                      <a
                        href={previewLinks.medium}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg py-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <BookOpen className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-neutral-200" aria-hidden="true" />
                          <span className="truncate">
                            {formatLinkDisplay(previewLinks.medium)}
                          </span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[#94A3B8] dark:text-neutral-500">
                    Add your .com website, GitHub, or Medium profile.
                  </p>
                )}
              </div>

              {/* Clean Unboxed Hobbies / Skills / Tools Summary */}
              {(draft.hobbies.length > 0 ||
                draft.skills.length > 0 ||
                draft.favoriteTools.length > 0) && (
                <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-neutral-800 space-y-3">
                  {draft.hobbies.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                        Hobbies
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-neutral-300">
                        {draft.hobbies.join(' · ')}
                      </p>
                    </div>
                  )}
                  {draft.skills.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                        Creative Skills
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-neutral-300">
                        {draft.skills.join(' · ')}
                      </p>
                    </div>
                  )}
                  {draft.favoriteTools.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                        Favorite Tools
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-neutral-300">
                        {draft.favoriteTools.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Shareable URL bar */}
              <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-neutral-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#64748B] dark:text-neutral-400">
                    Shareable Creator URL
                  </p>
                  <p className="font-mono text-xs text-[#0F172A] dark:text-neutral-200 truncate">
                    /u/{publicHandle || 'your-handle'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!publicHandle}
                  onClick={() => void handleCopyProfileLink()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1A1A1A] px-2.5 text-xs font-medium text-[#0F172A] dark:text-neutral-200 hover:bg-[#F1F5F9] dark:hover:bg-[#242424] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Quiet sample creator links so visitors can inspect public cards */}
          <div className="px-1">
            <p className="text-xs text-[#64748B] dark:text-neutral-400">
              Example public creator pages:{' '}
              {SEED_PROFILES.map((seed, idx) => (
                <React.Fragment key={seed.handle}>
                  {idx > 0 && <span aria-hidden="true"> · </span>}
                  <Link
                    href={`/u/${seed.handle}`}
                    className="font-medium text-[#0F172A] dark:text-neutral-200 hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline-offset-4 hover:underline"
                  >
                    @{seed.handle}
                  </Link>
                </React.Fragment>
              ))}
            </p>
          </div>
        </aside>

        {/* Right Column: Structured Profile Editor Form */}
        <form
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
          className="lg:col-span-7 xl:col-span-8 space-y-10"
        >
          {/* Guest Notice */}
          {!user && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4">
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    Previewing as guest
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569] dark:text-neutral-400">
                    Try out the 20 3D avatars and draft your details below. Sign
                    in when you are ready to save and publish your creator page.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openAuthModal({ mode: 'signin' })}
                className="inline-flex h-9 items-center justify-center rounded-lg bg-[#2563EB] px-4 text-xs font-medium text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}

          {/* 1. 20 Disney-Style 3D Animated Avatar Picker */}
          <AvatarPickerGrid
            selectedId={draft.avatarId}
            onSelect={(id) => updateField('avatarId', id)}
          />

          {/* 2. Personal Identity & About */}
          <section
            aria-labelledby="identity-heading"
            className="pt-8 border-t border-[#E2E8F0] dark:border-neutral-800 space-y-6"
          >
            <div>
              <h2
                id="identity-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#0F172A] dark:text-white"
              >
                Identity &amp; About
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                Tell the StickerUI community who you are and what you craft.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-full-name"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Full name
                </label>
                <input
                  id="profile-full-name"
                  type="text"
                  required
                  maxLength={80}
                  value={draft.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Maya Lin"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {fieldErrors.fullName && (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              {/* Creator Handle */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-handle"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Creator handle
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 font-mono text-xs text-[#64748B] dark:text-neutral-500"
                  >
                    /u/
                  </span>
                  <input
                    id="profile-handle"
                    type="text"
                    required
                    maxLength={32}
                    value={draft.handle}
                    onChange={(e) => updateField('handle', e.target.value)}
                    onBlur={() =>
                      updateField('handle', normalizeHandle(draft.handle))
                    }
                    placeholder="maya-lin"
                    aria-invalid={Boolean(fieldErrors.handle)}
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] pl-9 pr-3 font-mono text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>
                {fieldErrors.handle ? (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.handle}
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B] dark:text-neutral-500">
                    Lowercase letters, numbers, and hyphens.
                  </p>
                )}
              </div>

              {/* Role / Title */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-role"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Role or title
                </label>
                <input
                  id="profile-role"
                  type="text"
                  maxLength={80}
                  value={draft.roleTitle}
                  onChange={(e) => updateField('roleTitle', e.target.value)}
                  placeholder="Product Designer & Illustrator"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-location"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Location
                </label>
                <input
                  id="profile-location"
                  type="text"
                  maxLength={80}
                  value={draft.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="Seattle, WA"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Age */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-age"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Age
                </label>
                <input
                  id="profile-age"
                  type="text"
                  inputMode="numeric"
                  value={ageText}
                  onChange={(e) => handleAgeChange(e.target.value)}
                  placeholder="28"
                  aria-invalid={Boolean(fieldErrors.age)}
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 font-mono tabular-nums text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {fieldErrors.age ? (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.age}
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B] dark:text-neutral-500">
                    Optional · whole number between 13 and 120.
                  </p>
                )}
              </div>

              {/* Pronouns */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-pronouns"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Pronouns
                </label>
                <input
                  id="profile-pronouns"
                  type="text"
                  maxLength={32}
                  value={draft.pronouns}
                  onChange={(e) => updateField('pronouns', e.target.value)}
                  placeholder="she/her, he/him, they/them"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="profile-gender"
                  className="block text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Gender
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    id="profile-gender"
                    value={genderSelect}
                    onChange={(e) => handleGenderSelectChange(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  >
                    {GENDER_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  {genderSelect === 'Custom' && (
                    <input
                      type="text"
                      maxLength={40}
                      value={customGender}
                      onChange={(e) => {
                        setCustomGender(e.target.value);
                        updateField('gender', e.target.value);
                      }}
                      placeholder="Self-describe gender"
                      aria-label="Custom gender"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Short Bio */}
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="profile-bio"
                  className="text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  Short bio
                </label>
                <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                  {draft.bio.length} / 240
                </span>
              </div>
              <textarea
                id="profile-bio"
                rows={3}
                maxLength={240}
                value={draft.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                placeholder="Share a brief line about your craft, projects, or what you love making."
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 py-2.5 text-sm leading-relaxed text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          </section>

          {/* 3. Hobbies, Creative Skills & Favorite Tools */}
          <section
            aria-labelledby="interests-heading"
            className="pt-8 border-t border-[#E2E8F0] dark:border-neutral-800 space-y-7"
          >
            <div>
              <h2
                id="interests-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#0F172A] dark:text-white"
              >
                Hobbies, Skills &amp; Craft
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                Highlight your outside-of-work hobbies alongside your creative
                skills and daily tools.
              </p>
            </div>

            <TagListEditor
              label="Hobbies"
              helperText="Type a hobby and press Enter, or pick from the suggestions."
              placeholder="e.g., Film photography, bouldering, espresso"
              items={draft.hobbies}
              suggestions={HOBBY_SUGGESTIONS}
              onChange={(next) => updateField('hobbies', next)}
            />

            <TagListEditor
              label="Creative skills"
              helperText="Disciplines and specialties shown on your public creator card."
              placeholder="e.g., SVG animation, design systems, typography"
              items={draft.skills}
              suggestions={SKILL_SUGGESTIONS}
              onChange={(next) => updateField('skills', next)}
            />

            <TagListEditor
              label="Favorite tools"
              helperText="Design apps, code editors, and creative software you rely on."
              placeholder="e.g., Figma, Next.js, Blender, Procreate"
              items={draft.favoriteTools}
              suggestions={TOOL_SUGGESTIONS}
              onChange={(next) => updateField('favoriteTools', next)}
            />
          </section>

          {/* 4. Links (.com Website, GitHub, Medium) */}
          <section
            aria-labelledby="links-heading"
            className="pt-8 border-t border-[#E2E8F0] dark:border-neutral-800 space-y-6"
          >
            <div>
              <h2
                id="links-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#0F172A] dark:text-white"
              >
                Website &amp; Social Links
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                Connect your personal .com website, GitHub profile, and Medium
                articles.
              </p>
            </div>

            <div className="space-y-5">
              {/* .com Website */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-website"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  <Globe className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Personal .com website</span>
                </label>
                <input
                  id="profile-website"
                  type="url"
                  value={draft.websiteUrl}
                  onChange={(e) => updateField('websiteUrl', e.target.value)}
                  onBlur={() => handleLinkBlur('websiteUrl')}
                  placeholder="https://yourname.com"
                  aria-invalid={Boolean(fieldErrors.websiteUrl)}
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {fieldErrors.websiteUrl ? (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.websiteUrl}
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B] dark:text-neutral-500">
                    Must be a valid .com domain (automatically upgraded to
                    https://).
                  </p>
                )}
              </div>

              {/* GitHub */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-github"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  <Github className="h-4 w-4 text-[#0F172A] dark:text-neutral-200" aria-hidden="true" />
                  <span>GitHub</span>
                </label>
                <input
                  id="profile-github"
                  type="text"
                  value={draft.githubUrl}
                  onChange={(e) => updateField('githubUrl', e.target.value)}
                  onBlur={() => handleLinkBlur('githubUrl')}
                  placeholder="https://github.com/username or @username"
                  aria-invalid={Boolean(fieldErrors.githubUrl)}
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {fieldErrors.githubUrl ? (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.githubUrl}
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B] dark:text-neutral-500">
                    Paste your full GitHub URL or just your @username.
                  </p>
                )}
              </div>

              {/* Medium */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-medium"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100"
                >
                  <BookOpen className="h-4 w-4 text-[#0F172A] dark:text-neutral-200" aria-hidden="true" />
                  <span>Medium</span>
                </label>
                <input
                  id="profile-medium"
                  type="text"
                  value={draft.mediumUrl}
                  onChange={(e) => updateField('mediumUrl', e.target.value)}
                  onBlur={() => handleLinkBlur('mediumUrl')}
                  placeholder="https://medium.com/@username or @username"
                  aria-invalid={Boolean(fieldErrors.mediumUrl)}
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {fieldErrors.mediumUrl ? (
                  <p className="text-xs text-[#DC2626] dark:text-red-400">
                    {fieldErrors.mediumUrl}
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B] dark:text-neutral-500">
                    Supports medium.com/@handle or custom publication subdomains.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 5. Public Visibility Toggle */}
          <section
            aria-labelledby="visibility-heading"
            className="pt-8 border-t border-[#E2E8F0] dark:border-neutral-800"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="visibility-heading"
                  className="font-display text-lg font-semibold tracking-tight text-[#0F172A] dark:text-white"
                >
                  Shareable creator page
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                  Allow anyone with your link (/u/{publicHandle || 'your-handle'}
                  ) to view your avatar, bio, links, and public sticker kits.
                  Your email address is never shown publicly.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={draft.isPublic}
                aria-label="Toggle public creator page visibility"
                onClick={() => updateField('isPublic', !draft.isPublic)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909] ${
                  draft.isPublic
                    ? 'bg-[#2563EB]'
                    : 'bg-[#CBD5E1] dark:bg-neutral-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                    draft.isPublic ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Error & Cold-Start Feedback */}
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-[#FCA5A5] dark:border-red-900/70 bg-[#FEF2F2] dark:bg-red-950/35 px-4 py-3 text-sm text-[#991B1B] dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {wakingNotice && (
            <p className="text-xs text-[#475569] dark:text-neutral-400">
              Waking database — saving your profile momentarily…
            </p>
          )}

          {/* Docked Action Bar */}
          <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] dark:border-neutral-800 bg-white/95 dark:bg-[#141414]/95 px-4 py-3 shadow-lg shadow-slate-900/5 dark:shadow-black/50 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-medium">
              {savedAt && !isDirty ? (
                <span className="inline-flex items-center gap-1.5 text-[#15803D] dark:text-emerald-400">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  Profile and avatar saved
                </span>
              ) : isDirty ? (
                <span className="text-[#0F172A] dark:text-neutral-200">
                  You have unsaved changes
                </span>
              ) : (
                <span className="text-[#64748B] dark:text-neutral-400">
                  Up to date
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isDirty && (
                <button
                  type="button"
                  onClick={handleDiscard}
                  disabled={saving}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-700 bg-white dark:bg-[#1A1A1A] px-3.5 text-sm font-medium text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#242424] hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Discard</span>
                </button>
              )}

              <button
                type="submit"
                disabled={saving || (Boolean(user) && !isDirty && Boolean(profile))}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#141414]"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Saving…</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>{user ? 'Save Profile' : 'Sign In & Save'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
