import {
  createClient,
  type BackendClient,
} from '@aws-amplifygen3/backend-client-js';

let cachedClient: BackendClient | null = null;

function isPlaceholder(value: string): boolean {
  return (
    !value ||
    value === 'MY_AMPLIFY_BACKEND_URL' ||
    value === 'MY_AMPLIFY_BACKEND_PUBLISHABLE_KEY' ||
    value.startsWith('<')
  );
}

function normalizeBackendUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (isPlaceholder(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function readEnvCredentials(): { url: string; key: string } | null {
  const rawUrl =
    process.env.NEXT_PUBLIC_AMPLIFY_BACKEND_URL ||
    process.env.AMPLIFY_BACKEND_URL ||
    '';
  const rawKey = (
    process.env.NEXT_PUBLIC_AMPLIFY_BACKEND_PUBLISHABLE_KEY ||
    process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ||
    ''
  ).trim();

  const url = normalizeBackendUrl(rawUrl);
  if (!url || isPlaceholder(rawKey)) return null;
  return { url, key: rawKey };
}

/**
 * Returns true when AWS Amplify Gen 3 backend environment variables are set and valid.
 * When false, the data service transparently operates in full local preview mode.
 */
export function isAmplifyConfigured(): boolean {
  return readEnvCredentials() !== null;
}

/**
 * Lazily creates and caches the Amplify Gen 3 backend client.
 * Returns null when Amplify environment variables are not configured or invalid.
 */
export function getBackendClient(): BackendClient | null {
  const creds = readEnvCredentials();
  if (!creds) return null;

  if (!cachedClient) {
    try {
      cachedClient = createClient(creds.url, creds.key, {
        db: {
          schema: 'public',
          retry: true,
        },
        auth: {
          storageKey: 'stickerui-amplify-auth',
          sessionStore: 'localStorage',
          crossTabSync: true,
        },
      });
    } catch {
      return null;
    }
  }

  return cachedClient;
}
