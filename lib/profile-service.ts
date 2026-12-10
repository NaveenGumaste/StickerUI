import { getBackendClient } from './backend';
import {
  USER_DATA_CACHE_TTL_MS,
  dedupeInFlight,
  getCacheGeneration,
  isCacheFresh,
  readCachedProfile,
  writeCachedProfile,
} from './client-cache';
import {
  DEFAULT_AVATAR_ID,
  isValidAvatarId,
} from './avatars';
import {
  listMyCanvases,
  listMyKits,
  type AuthUser,
  type RequestOptions,
  type StickerCanvas,
  type StickerKit,
} from './data-service';

export interface UserProfile {
  ownerId: string;
  handle: string;
  avatarId: string;
  fullName: string;
  roleTitle: string;
  bio: string;
  age: number | null;
  gender: string;
  pronouns: string;
  location: string;
  hobbies: string[];
  skills: string[];
  favoriteTools: string[];
  websiteUrl: string;
  githubUrl: string;
  mediumUrl: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileInput {
  handle: string;
  avatarId: string;
  fullName: string;
  roleTitle: string;
  bio: string;
  age: number | null;
  gender: string;
  pronouns: string;
  location: string;
  hobbies: string[];
  skills: string[];
  favoriteTools: string[];
  websiteUrl: string;
  githubUrl: string;
  mediumUrl: string;
  isPublic: boolean;
}

export type ProfileFieldErrorKey =
  | 'fullName'
  | 'handle'
  | 'age'
  | 'bio'
  | 'roleTitle'
  | 'gender'
  | 'pronouns'
  | 'location'
  | 'websiteUrl'
  | 'githubUrl'
  | 'mediumUrl';

export type ProfileFieldErrors = Partial<Record<ProfileFieldErrorKey, string>>;

export const GENDER_OPTIONS = [
  'Prefer not to say',
  'Female',
  'Male',
  'Non-binary',
  'Genderqueer',
  'Custom',
] as const;

export const HOBBY_SUGGESTIONS = [
  'Sketching',
  'Analog Photography',
  'Coffee Brewing',
  'Indie Games',
  'Ceramics',
  'Cycling',
  'Mechanical Keyboards',
  'Synth Music',
  'Hiking',
  'Bookbinding',
] as const;

export const SKILL_SUGGESTIONS = [
  'SVG Animation',
  'Design Systems',
  'UI Engineering',
  'Illustration',
  'Brand Identity',
  'Motion Design',
  'Typography',
  'Prototyping',
  '3D Modeling',
  'Creative Coding',
] as const;

export const TOOL_SUGGESTIONS = [
  'Figma',
  'Next.js',
  'Blender',
  'Framer Motion',
  'Tailwind CSS',
  'Illustrator',
  'VS Code',
  'Procreate',
  'Rive',
  'Linear',
] as const;

const LOCAL_PROFILES_KEY = 'stickerui:preview:profiles:v1';

// Seeded creator profiles for local preview mode so /u/[handle] works immediately
export const SEED_PROFILES: UserProfile[] = [
  {
    ownerId: 'seed-maya',
    handle: 'maya-lin',
    avatarId: 'clara',
    fullName: 'Maya Lin',
    roleTitle: 'Staff Design Systems Engineer',
    bio: 'Crafting tactile vector micro-interactions, accessible UI primitives, and crisp SaaS sticker kits in Seattle.',
    age: 29,
    gender: 'Female',
    pronouns: 'she/her',
    location: 'Seattle, WA',
    hobbies: ['Analog Photography', 'Ceramics', 'Coffee Brewing', 'Sketching'],
    skills: ['Design Systems', 'SVG Animation', 'UI Engineering', 'Typography'],
    favoriteTools: ['Figma', 'Next.js', 'Tailwind CSS', 'Motion'],
    websiteUrl: 'https://mayalin.com',
    githubUrl: 'https://github.com/mayalin',
    mediumUrl: 'https://medium.com/@mayalin',
    isPublic: true,
    createdAt: '2026-11-28T10:00:00.000Z',
    updatedAt: '2026-12-02T14:20:00.000Z',
  },
  {
    ownerId: 'seed-kenji',
    handle: 'kenji-sato',
    avatarId: 'kenji',
    fullName: 'Kenji Sato',
    roleTitle: 'Brand Illustrator & Creative Technologist',
    bio: 'Blending warm editorial illustration with lightweight CSS animation for independent cafes, studios, and makers.',
    age: 32,
    gender: 'Male',
    pronouns: 'he/him',
    location: 'Tokyo, Japan',
    hobbies: ['Matcha Tasting', 'Cycling', 'Bookbinding', 'Vinyl Records'],
    skills: ['Illustration', 'Brand Identity', 'Motion Design', 'SVG Animation'],
    favoriteTools: ['Illustrator', 'Procreate', 'Figma', 'VS Code'],
    websiteUrl: 'https://kenjisato.com',
    githubUrl: 'https://github.com/kenjisato',
    mediumUrl: 'https://medium.com/@kenjisato',
    isPublic: true,
    createdAt: '2026-11-30T08:30:00.000Z',
    updatedAt: '2026-12-03T11:05:00.000Z',
  },
  {
    ownerId: 'seed-alex',
    handle: 'alex-rivera',
    avatarId: 'leo',
    fullName: 'Alex Rivera',
    roleTitle: 'Indie Developer & Open-Source Maintainer',
    bio: 'Building developer tools, clean changelog workflows, and playful vector badges for modern READMEs.',
    age: 27,
    gender: 'Non-binary',
    pronouns: 'they/them',
    location: 'Austin, TX',
    hobbies: ['Mechanical Keyboards', 'Indie Games', 'Hiking', 'Synth Music'],
    skills: ['UI Engineering', 'Creative Coding', 'Prototyping', 'Design Systems'],
    favoriteTools: ['VS Code', 'Next.js', 'Tailwind CSS', 'Linear'],
    websiteUrl: 'https://alexrivera.com',
    githubUrl: 'https://github.com/alexrivera',
    mediumUrl: 'https://medium.com/@alexrivera',
    isPublic: true,
    createdAt: '2026-12-01T16:10:00.000Z',
    updatedAt: '2026-12-04T09:45:00.000Z',
  },
];

// ---------------- Cold-start Retry Helpers ----------------

function isColdStartError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const rec = err as { status?: number; code?: string; message?: string };
  const msg = String(rec.message || '').toLowerCase();
  if (rec.status === 503 || rec.status === 504 || rec.status === 502) return true;
  if (rec.code === '57P03' || rec.code === 'PGRST000') return true;
  return (
    msg.includes('starting up') ||
    msg.includes('waking') ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('temporarily unavailable')
  );
}

async function withColdStartRetry<T>(
  operation: () => Promise<T>,
  options?: RequestOptions
): Promise<T> {
  const delays = [1200, 2600];
  let attempt = 0;
  while (true) {
    try {
      return await operation();
    } catch (err) {
      if (attempt < delays.length && isColdStartError(err)) {
        options?.onWaking?.();
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
        attempt += 1;
        continue;
      }
      throw err;
    }
  }
}

// ---------------- Normalization & Strict Validation ----------------

export function normalizeHandle(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
}

export function deriveDefaultHandle(user: AuthUser): string {
  const base =
    normalizeHandle(user.name) ||
    normalizeHandle(user.email.split('@')[0] || '') ||
    'creator';
  const padded = base.length >= 3 ? base : `${base}-ui`;
  return padded.slice(0, 32);
}

export function sanitizeTagList(items: string[], maxItems = 12): string[] {
  const seen = new Set<string>();
  const clean: string[] = [];
  for (const raw of items) {
    const trimmed = raw.trim().replace(/\s+/g, ' ').slice(0, 36);
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    clean.push(trimmed);
    if (clean.length >= maxItems) break;
  }
  return clean;
}

function normalizeExternalWebUrl(
  raw: string,
  options: {
    invalidMsg: string;
    tooLongMsg: string;
    maxLen?: number;
  }
): { url: string; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) return { url: '', error: null };

  if (/^(javascript|data|vbscript|file|ftp|blob|about):/i.test(trimmed)) {
    return { url: '', error: options.invalidMsg };
  }

  const hasExplicitScheme = /^https?:\/\//i.test(trimmed);
  if (!hasExplicitScheme && /^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return { url: '', error: options.invalidMsg };
  }

  const candidate = hasExplicitScheme
    ? trimmed
    : `https://${trimmed.replace(/^\/+/, '')}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { url: '', error: options.invalidMsg };
    }

    const hostname = parsed.hostname.toLowerCase();
    const isIpv4 = /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);
    const isIpv6 = hostname.startsWith('[') || hostname.includes(':');
    const isLocalHost =
      hostname === 'localhost' ||
      hostname.endsWith('.localhost') ||
      hostname.endsWith('.local') ||
      hostname.endsWith('.internal');

    if (
      !hostname ||
      isLocalHost ||
      isIpv4 ||
      isIpv6 ||
      !/^([a-z0-9-]+\.)+(xn--[a-z0-9]{2,}|[a-z]{2,24})$/i.test(hostname)
    ) {
      return { url: '', error: options.invalidMsg };
    }

    // Preserve explicit http:// or https://, trim trailing slash only on bare domain root
    const serialized = parsed.toString();
    const cleaned =
      parsed.pathname === '/' && !parsed.search && !parsed.hash
        ? serialized.replace(/\/$/, '')
        : serialized;

    const maxLen = options.maxLen ?? 200;
    if (cleaned.length > maxLen) {
      return { url: '', error: options.tooLongMsg };
    }

    return { url: cleaned, error: null };
  } catch {
    return { url: '', error: options.invalidMsg };
  }
}

export function normalizeWebsiteUrl(raw: string): {
  url: string;
  error: string | null;
} {
  return normalizeExternalWebUrl(raw, {
    invalidMsg:
      'Enter a valid http:// or https:// website URL (for example, https://yourname.in or https://studio.cv).',
    tooLongMsg: 'Website URL must be 200 characters or fewer.',
    maxLen: 200,
  });
}

export const normalizeWebsiteComUrl = normalizeWebsiteUrl;

export function normalizeGithubUrl(raw: string): {
  url: string;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { url: '', error: null };

  if (/^(javascript|data|vbscript|file|ftp|blob|about):/i.test(trimmed)) {
    return { url: '', error: 'Enter a valid GitHub URL or @username.' };
  }

  // Allow @username or bare username shorthand
  if (!trimmed.includes('/') && !trimmed.includes('.') && !trimmed.includes(':')) {
    const handle = trimmed.replace(/^@+/, '');
    if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(handle)) {
      return {
        url: '',
        error: 'Enter a valid GitHub username or http(s)://github.com/username URL.',
      };
    }
    return { url: `https://github.com/${handle}`, error: null };
  }

  return normalizeExternalWebUrl(trimmed, {
    invalidMsg:
      'Enter a valid http:// or https:// GitHub URL (for example, https://github.com/username).',
    tooLongMsg: 'GitHub URL must be 200 characters or fewer.',
    maxLen: 200,
  });
}

export function normalizeMediumUrl(raw: string): {
  url: string;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { url: '', error: null };

  if (/^(javascript|data|vbscript|file|ftp|blob|about):/i.test(trimmed)) {
    return { url: '', error: 'Enter a valid Medium URL or @handle.' };
  }

  // Allow @handle or bare handle shorthand
  if (!trimmed.includes('/') && !trimmed.includes('.') && !trimmed.includes(':')) {
    const handle = trimmed.replace(/^@+/, '');
    if (!/^[a-zA-Z0-9._-]{2,40}$/.test(handle)) {
      return {
        url: '',
        error: 'Enter a Medium @handle or http(s)://medium.com/@handle URL.',
      };
    }
    return { url: `https://medium.com/@${handle}`, error: null };
  }

  return normalizeExternalWebUrl(trimmed, {
    invalidMsg:
      'Enter a valid http:// or https:// Medium or publication URL (for example, https://medium.com/@yourname).',
    tooLongMsg: 'Medium URL must be 200 characters or fewer.',
    maxLen: 200,
  });
}

export function validateProfileInput(input: UserProfileInput): {
  normalized: UserProfileInput;
  errors: ProfileFieldErrors;
  isValid: boolean;
} {
  const errors: ProfileFieldErrors = {};

  const fullName = input.fullName.trim().slice(0, 80);
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const handle = normalizeHandle(input.handle);
  if (!/^[a-z0-9][a-z0-9-]{2,31}$/.test(handle)) {
    errors.handle =
      'Handle must be 3–32 characters using lowercase letters, numbers, or hyphens.';
  }

  let age: number | null = null;
  if (input.age !== null && input.age !== undefined) {
    const num = Number(input.age);
    if (!Number.isInteger(num) || num < 13 || num > 120) {
      errors.age = 'Age must be a whole number between 13 and 120.';
    } else {
      age = num;
    }
  }

  const roleTitle = input.roleTitle.trim().slice(0, 80);
  const bio = input.bio.trim().slice(0, 240);
  const gender = input.gender.trim().slice(0, 40);
  const pronouns = input.pronouns.trim().slice(0, 32);
  const location = input.location.trim().slice(0, 80);

  const web = normalizeWebsiteComUrl(input.websiteUrl);
  if (web.error) errors.websiteUrl = web.error;

  const gh = normalizeGithubUrl(input.githubUrl);
  if (gh.error) errors.githubUrl = gh.error;

  const med = normalizeMediumUrl(input.mediumUrl);
  if (med.error) errors.mediumUrl = med.error;

  const normalized: UserProfileInput = {
    handle,
    avatarId: isValidAvatarId(input.avatarId)
      ? input.avatarId
      : DEFAULT_AVATAR_ID,
    fullName,
    roleTitle,
    bio,
    age,
    gender,
    pronouns,
    location,
    hobbies: sanitizeTagList(input.hobbies, 12),
    skills: sanitizeTagList(input.skills, 12),
    favoriteTools: sanitizeTagList(input.favoriteTools, 12),
    websiteUrl: web.url,
    githubUrl: gh.url,
    mediumUrl: med.url,
    isPublic: Boolean(input.isPublic),
  };

  return {
    normalized,
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function createDefaultProfileDraft(user?: AuthUser | null): UserProfileInput {
  const fullName = user?.name?.trim() || '';
  const handle = user ? deriveDefaultHandle(user) : 'creative-maker';
  return {
    handle,
    avatarId: DEFAULT_AVATAR_ID,
    fullName,
    roleTitle: '',
    bio: '',
    age: null,
    gender: '',
    pronouns: '',
    location: '',
    hobbies: [],
    skills: [],
    favoriteTools: [],
    websiteUrl: '',
    githubUrl: '',
    mediumUrl: '',
    isPublic: true,
  };
}

// ---------------- Local Preview Storage Helpers ----------------

function readLocalProfiles(): UserProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UserProfile[]) : [];
  } catch {
    return [];
  }
}

function writeLocalProfiles(profiles: UserProfile[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage write errors
  }
}

// ---------------- Row Mapper ----------------

function mapProfileRow(row: Record<string, unknown>): UserProfile {
  const rawAvatar = String(row.avatar_id || DEFAULT_AVATAR_ID);
  const rawAge = row.age;
  const age =
    typeof rawAge === 'number' && Number.isFinite(rawAge) ? rawAge : null;

  return {
    ownerId: String(row.owner_id || ''),
    handle: String(row.handle || ''),
    avatarId: isValidAvatarId(rawAvatar) ? rawAvatar : DEFAULT_AVATAR_ID,
    fullName: String(row.full_name || ''),
    roleTitle: String(row.role_title || ''),
    bio: String(row.bio || ''),
    age,
    gender: String(row.gender || ''),
    pronouns: String(row.pronouns || ''),
    location: String(row.location || ''),
    hobbies: Array.isArray(row.hobbies)
      ? row.hobbies.map((v) => String(v))
      : [],
    skills: Array.isArray(row.skills) ? row.skills.map((v) => String(v)) : [],
    favoriteTools: Array.isArray(row.favorite_tools)
      ? row.favorite_tools.map((v) => String(v))
      : [],
    websiteUrl: String(row.website_url || ''),
    githubUrl: String(row.github_url || ''),
    mediumUrl: String(row.medium_url || ''),
    isPublic: row.is_public !== false,
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: String(row.updated_at || new Date().toISOString()),
  };
}

// ---------------- Profile CRUD Operations ----------------

export function getCachedMyProfileSnapshot(ownerId: string): {
  profile: UserProfile | null;
  hasCache: boolean;
  isFresh: boolean;
} {
  if (!ownerId) return { profile: null, hasCache: false, isFresh: false };
  const cached = readCachedProfile(ownerId);
  if (!cached) return { profile: null, hasCache: false, isFresh: false };
  return {
    profile: cached.data,
    hasCache: true,
    isFresh: isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS),
  };
}

export async function getMyProfile(
  ownerId: string,
  options?: RequestOptions
): Promise<UserProfile | null> {
  if (!ownerId) return null;

  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedProfile(ownerId);
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS)
    ) {
      return cached.data;
    }

    const gen = getCacheGeneration();
    return dedupeInFlight(`myProfile:${ownerId}`, async () => {
      try {
        const { data, error } = await withColdStartRetry(async () => {
          const res = await backend
            .from('user_profiles')
            .select('*')
            .eq('owner_id', ownerId)
            .maybeSingle();
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);
        if (error) return cached?.data ?? null;
        const mapped = data
          ? mapProfileRow(data as Record<string, unknown>)
          : null;
        writeCachedProfile(ownerId, mapped, gen);
        return mapped;
      } catch {
        return cached?.data ?? null;
      }
    });
  }

  const local = readLocalProfiles();
  const found = local.find((p) => p.ownerId === ownerId) ?? null;
  writeCachedProfile(ownerId, found);
  return found;
}

export async function getProfileByHandle(
  handle: string,
  options?: RequestOptions
): Promise<UserProfile | null> {
  const cleanHandle = normalizeHandle(handle);
  if (!cleanHandle) return null;

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('user_profiles')
          .select('*')
          .eq('handle', cleanHandle)
          .maybeSingle();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);
      if (error || !data) return null;
      return mapProfileRow(data as Record<string, unknown>);
    } catch {
      return null;
    }
  }

  const local = readLocalProfiles();
  const localMatch = local.find((p) => p.handle === cleanHandle);
  if (localMatch) return localMatch;
  return SEED_PROFILES.find((p) => p.handle === cleanHandle) ?? null;
}

export interface UpsertProfileResult {
  profile: UserProfile | null;
  error: string | null;
  fieldErrors: ProfileFieldErrors;
}

export async function upsertMyProfile(
  user: AuthUser,
  input: UserProfileInput,
  options?: RequestOptions
): Promise<UpsertProfileResult> {
  const validation = validateProfileInput(input);
  if (!validation.isValid) {
    return {
      profile: null,
      error: 'Please fix the highlighted profile fields before saving.',
      fieldErrors: validation.errors,
    };
  }

  const clean = validation.normalized;
  const backend = getBackendClient();

  if (backend) {
    try {
      const payload = {
        owner_id: user.id,
        handle: clean.handle,
        avatar_id: clean.avatarId,
        full_name: clean.fullName,
        role_title: clean.roleTitle,
        bio: clean.bio,
        age: clean.age,
        gender: clean.gender,
        pronouns: clean.pronouns,
        location: clean.location,
        hobbies: clean.hobbies,
        skills: clean.skills,
        favorite_tools: clean.favoriteTools,
        website_url: clean.websiteUrl,
        github_url: clean.githubUrl,
        medium_url: clean.mediumUrl,
        is_public: clean.isPublic,
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('user_profiles')
          .upsert(payload, { onConflict: 'owner_id' })
          .select('*')
          .single();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (error || !data) {
        const msg = String(error?.message || '');
        const code = String((error as { code?: string } | null)?.code || '');
        if (code === '23505' || msg.toLowerCase().includes('handle')) {
          return {
            profile: null,
            error: 'That creator handle is already taken. Try another one.',
            fieldErrors: {
              handle: 'This handle is already in use.',
            },
          };
        }
        return {
          profile: null,
          error: msg || 'Could not save your profile right now.',
          fieldErrors: {},
        };
      }

      const savedProfile = mapProfileRow(data as Record<string, unknown>);
      writeCachedProfile(user.id, savedProfile);
      return {
        profile: savedProfile,
        error: null,
        fieldErrors: {},
      };
    } catch (err) {
      return {
        profile: null,
        error:
          err instanceof Error ? err.message : 'Failed to save your profile.',
        fieldErrors: {},
      };
    }
  }

  // Local preview mode persistence
  const existing = readLocalProfiles();
  const handleTakenByOther =
    existing.some(
      (p) => p.handle === clean.handle && p.ownerId !== user.id
    ) ||
    SEED_PROFILES.some(
      (p) => p.handle === clean.handle && p.ownerId !== user.id
    );

  if (handleTakenByOther) {
    return {
      profile: null,
      error: 'That creator handle is already taken. Try another one.',
      fieldErrors: {
        handle: 'This handle is already in use.',
      },
    };
  }

  const now = new Date().toISOString();
  const prev = existing.find((p) => p.ownerId === user.id);
  const nextProfile: UserProfile = {
    ownerId: user.id,
    ...clean,
    createdAt: prev?.createdAt ?? now,
    updatedAt: now,
  };

  const nextList = [
    nextProfile,
    ...existing.filter((p) => p.ownerId !== user.id),
  ];
  writeLocalProfiles(nextList);
  writeCachedProfile(user.id, nextProfile);

  return {
    profile: nextProfile,
    error: null,
    fieldErrors: {},
  };
}

export interface SaveAvatarResult {
  profile: UserProfile | null;
  error: string | null;
}

export async function saveMyAvatar(
  user: AuthUser,
  avatarId: string,
  options?: RequestOptions
): Promise<SaveAvatarResult> {
  if (!isValidAvatarId(avatarId)) {
    return { profile: null, error: 'Please select a valid 3D avatar.' };
  }

  const now = new Date().toISOString();
  const backend = getBackendClient();

  if (backend) {
    try {
      // Update existing profile row first so any other saved fields remain untouched
      const existingUpdate = await withColdStartRetry(async () => {
        const res = await backend
          .from('user_profiles')
          .update({ avatar_id: avatarId, updated_at: now })
          .eq('owner_id', user.id)
          .select('*')
          .maybeSingle();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (!existingUpdate.error && existingUpdate.data) {
        const updatedProfile = mapProfileRow(
          existingUpdate.data as Record<string, unknown>
        );
        writeCachedProfile(user.id, updatedProfile);
        return {
          profile: updatedProfile,
          error: null,
        };
      }

      // If no profile row exists yet, create a starter profile with the chosen avatar
      const baseHandle = deriveDefaultHandle(user);
      const fallbackName =
        user.name?.trim().slice(0, 80) ||
        user.email.split('@')[0]?.slice(0, 80) ||
        'Creator';

      for (let attempt = 0; attempt < 2; attempt += 1) {
        const candidateHandle =
          attempt === 0
            ? baseHandle
            : `${baseHandle.slice(0, 26)}-${Math.random()
                .toString(36)
                .slice(2, 6)}`;

        const inserted = await withColdStartRetry(async () => {
          const res = await backend
            .from('user_profiles')
            .insert({
              owner_id: user.id,
              handle: candidateHandle,
              avatar_id: avatarId,
              full_name: fallbackName,
              is_public: true,
              updated_at: now,
            })
            .select('*')
            .single();
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);

        if (!inserted.error && inserted.data) {
          const createdProfile = mapProfileRow(
            inserted.data as Record<string, unknown>
          );
          writeCachedProfile(user.id, createdProfile);
          return {
            profile: createdProfile,
            error: null,
          };
        }

        const code = String(
          (inserted.error as { code?: string } | null)?.code || ''
        );
        if (code !== '23505') {
          return {
            profile: null,
            error:
              inserted.error?.message || 'Could not save your avatar right now.',
          };
        }
      }

      return {
        profile: null,
        error: 'Could not reserve a creator handle while saving your avatar.',
      };
    } catch (err) {
      return {
        profile: null,
        error:
          err instanceof Error ? err.message : 'Failed to save your avatar.',
      };
    }
  }

  // Local preview mode persistence
  const existing = readLocalProfiles();
  const prev = existing.find((p) => p.ownerId === user.id);

  if (prev) {
    const updated: UserProfile = {
      ...prev,
      avatarId,
      updatedAt: now,
    };
    writeLocalProfiles([
      updated,
      ...existing.filter((p) => p.ownerId !== user.id),
    ]);
    writeCachedProfile(user.id, updated);
    return { profile: updated, error: null };
  }

  const takenHandles = new Set([
    ...existing.map((p) => p.handle),
    ...SEED_PROFILES.map((p) => p.handle),
  ]);
  let handle = deriveDefaultHandle(user);
  if (takenHandles.has(handle)) {
    handle = `${handle.slice(0, 26)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  const created: UserProfile = {
    ownerId: user.id,
    handle,
    avatarId,
    fullName:
      user.name?.trim().slice(0, 80) ||
      user.email.split('@')[0]?.slice(0, 80) ||
      'Creator',
    roleTitle: '',
    bio: '',
    age: null,
    gender: '',
    pronouns: '',
    location: '',
    hobbies: [],
    skills: [],
    favoriteTools: [],
    websiteUrl: '',
    githubUrl: '',
    mediumUrl: '',
    isPublic: true,
    createdAt: now,
    updatedAt: now,
  };

  writeLocalProfiles([created, ...existing]);
  writeCachedProfile(user.id, created);
  return { profile: created, error: null };
}

export async function listCreatorPublicWork(
  ownerId: string,
  options?: RequestOptions
): Promise<{ kits: StickerKit[]; canvases: StickerCanvas[] }> {
  if (!ownerId) return { kits: [], canvases: [] };
  const [kits, canvases] = await Promise.all([
    listMyKits(ownerId, options),
    listMyCanvases(ownerId, options),
  ]);
  return {
    kits: kits.filter((k) => k.isPublic),
    canvases: canvases.filter((c) => c.isPublic),
  };
}
