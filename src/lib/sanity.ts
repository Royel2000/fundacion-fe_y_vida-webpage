import type { Locale, SiteContent } from '../data/content/types';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET;
const apiVersion = import.meta.env.SANITY_API_VERSION || '2025-01-01';
const token = import.meta.env.SANITY_READ_TOKEN;

export const sanityConfigured = Boolean(projectId && dataset);

function fileAssetUrl(ref: string): string | null {
  const match = ref.match(/^file-([a-z0-9]+)-([a-z0-9]+)$/i);
  if (!match || !projectId || !dataset) return null;

  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${match[1]}.${match[2]}`;
}

function resolveHeroVideoFile(content: Partial<SiteContent>) {
  const background = (
    content as {
      home?: {
        hero?: {
          backgroundVideo?: {
            localUrl?: string;
            localFile?: { asset?: { _ref?: string } };
          };
        };
      };
    }
  ).home?.hero?.backgroundVideo;

  const ref = background?.localFile?.asset?._ref;
  if (!ref) return;

  const url = fileAssetUrl(ref);
  if (url) background.localUrl = url;
}

export async function fetchSanityContent(locale: Locale): Promise<Partial<SiteContent> | null> {
  if (!projectId || !dataset) return null;

  const url = new URL(
    `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`,
  );
  url.searchParams.set('query', '*[_type == "siteContent" && locale == $locale][0]');
  url.searchParams.set('$locale', JSON.stringify(locale));

  try {
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (!response.ok) {
      console.warn(`[sanity] No se pudo cargar "${locale}" (${response.status}). Se usará el contenido local.`);
      return null;
    }

    const payload = (await response.json()) as { result?: Partial<SiteContent> | null };
    const content = payload.result ?? null;

    if (content) resolveHeroVideoFile(content);

    return content;
  } catch (error) {
    console.warn(`[sanity] Error al cargar "${locale}". Se usará el contenido local.`, error);
    return null;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function mergeContent<T>(base: T, override: unknown): T {
  if (Array.isArray(override)) {
    return (override.length > 0 ? override : base) as T;
  }

  if (isPlainObject(override)) {
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };

    for (const [key, value] of Object.entries(override)) {
      if (value === null || value === undefined) continue;
      result[key] = mergeContent((base as Record<string, unknown>)?.[key], value);
    }

    return result as T;
  }

  return (override ?? base) as T;
}
