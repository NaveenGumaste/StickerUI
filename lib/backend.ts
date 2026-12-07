import {
  createClient,
  type BackendClient,
} from '@aws-amplifygen3/backend-client-js';

let cachedClient: BackendClient | null = null;

function readEnvCredentials(): { url: string; key: string } | null {
  const url = (process.env.AMPLIFY_BACKEND_URL ?? '').trim();
  const key = (process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? '').trim();
  if (!url || !key) return null;
  return { url, key };
}

/**
 * Returns true when AWS Amplify Gen 3 backend environment variables are set.
 * When false, the data service transparently operates in full local preview mode.
 */
export function isAmplifyConfigured(): boolean {
  return readEnvCredentials() !== null;
}

/**
 * Lazily creates and caches the Amplify Gen 3 backend client.
 * Returns null when Amplify environment variables are not configured.
 */
export function getBackendClient(): BackendClient | null {
  const creds = readEnvCredentials();
  if (!creds) return null;

  if (!cachedClient) {
    cachedClient = createClient(creds.url, creds.key, {
      db: {
        schema: 'public',
        retry: true,
      },
      auth: {
        storageKey: 'stickerui-amplify-auth',
        crossTabSync: true,
      },
    });
  }

  return cachedClient;
}
