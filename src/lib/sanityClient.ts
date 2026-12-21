import { createImageUrlBuilder } from '@sanity/image-url';
import type { Locale } from '../data/content/types';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET ?? 'production';
const apiVersion = import.meta.env.SANITY_API_VERSION || '2025-01-01';
const token = import.meta.env.SANITY_READ_TOKEN;

const imageBuilder = projectId
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export interface SanityImage {
  _type?: string;
  alt?: string;
  asset?: { _ref?: string; _type?: string };
  hotspot?: unknown;
  crop?: unknown;
}

export async function sanityQuery<T>(
  groq: string,
  params: Record<string, string>,
): Promise<T | null> {
  if (!projectId) return null;

  const url = new URL(
    `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`,
  );
  url.searchParams.set('query', groq);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  }

  try {
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (!response.ok) {
      console.warn(`[sanity] Consulta fallida (${response.status}): ${groq.slice(0, 60)}`);
      return null;
    }

    const payload = (await response.json()) as { result?: T };
    return payload.result ?? null;
  } catch (error) {
    console.warn('[sanity] Error al consultar el contenido remoto.', error);
    return null;
  }
}

export function sanityImageUrl(
  image: SanityImage | null | undefined,
  width = 1200,
): string | null {
  if (!image?.asset?._ref || !imageBuilder) return null;

  return imageBuilder
    .image(image as never)
    .width(width)
    .fit('max')
    .auto('format')
    .url();
}

export type { Locale };
