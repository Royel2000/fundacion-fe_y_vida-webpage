import type { Locale, SiteContent } from '../data/content/types';
import { sanityImageUrl, type SanityImage } from './sanityClient';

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

type AnyRecord = Record<string, any>;

function imageUrl(image: unknown, width: number): string | undefined {
  if (!image || typeof image !== 'object') return undefined;
  return sanityImageUrl(image as SanityImage, width) ?? undefined;
}

function imageAlt(image: unknown): string | undefined {
  if (!image || typeof image !== 'object') return undefined;
  const alt = (image as AnyRecord).alt;
  return typeof alt === 'string' && alt.trim() ? alt.trim() : undefined;
}

function resolveImageList(images: unknown, width: number): string[] {
  if (!Array.isArray(images)) return [];
  return images
    .map((image) => imageUrl(image, width))
    .filter((url): url is string => Boolean(url));
}

/**
 * Convierte las imágenes subidas a Sanity (objetos `image` con `asset._ref`)
 * en URLs de su CDN, en campos `*Url` que consumen los componentes.
 */
function resolveSanityImages(content: Partial<SiteContent>) {
  const raw = content as AnyRecord;

  const site = raw.site;
  if (site) {
    const logo = imageUrl(site.logo, 400);
    if (logo) site.logoUrl = logo;
    const logoLight = imageUrl(site.logoLight, 400);
    if (logoLight) site.logoLightUrl = logoLight;
    const ogImage = imageUrl(site.ogImage, 1200);
    if (ogImage) site.ogImageUrl = ogImage;
    const favicon = imageUrl(site.favicon, 128);
    if (favicon) site.faviconUrl = favicon;
  }

  const hero = raw.home?.hero;
  if (hero) {
    const background = imageUrl(hero.backgroundImage, 2000);
    if (background) {
      hero.backgroundImageUrl = background;
      const alt = imageAlt(hero.backgroundImage);
      if (alt) hero.backgroundImageAlt = alt;
    }
  }

  const project = raw.home?.project;
  if (project) {
    const image = imageUrl(project.image, 1200);
    if (image) project.imageUrl = image;
  }

  const about = raw.home?.about;
  if (about) {
    const image = imageUrl(about.image, 1400);
    if (image) {
      about.imageUrl = image;
      const alt = imageAlt(about.image);
      if (alt) about.imageAlt = alt;
    }
    const gallery = resolveImageList(about.gallery, 900);
    if (gallery.length) about.galleryUrls = gallery;
  }

  if (Array.isArray(raw.programs)) {
    for (const program of raw.programs) {
      const image = imageUrl(program?.image, 900);
      if (image) {
        program.imageUrl = image;
        const alt = imageAlt(program.image);
        if (alt) program.imageAlt = alt;
      }
    }
  }

  if (Array.isArray(raw.team)) {
    for (const member of raw.team) {
      const photo = imageUrl(member?.photo, 900);
      if (photo) {
        member.photoUrl = photo;
        const alt = imageAlt(member.photo);
        if (alt) member.photoAlt = alt;
      }
    }
  }

  if (raw.history) {
    const images = resolveImageList(raw.history.images, 1400);
    if (images.length) raw.history.imageUrls = images;
  }

  if (Array.isArray(raw.upcomingProjects)) {
    for (const project of raw.upcomingProjects) {
      const image = imageUrl(project?.imageFile, 1200);
      if (image) project.imageUrl = image;
      const logo = imageUrl(project?.logoFile, 400);
      if (logo) project.logoUrl = logo;
      const gallery = resolveImageList(project?.galleryFiles, 1200);
      if (gallery.length) project.galleryUrls = gallery;
    }
  }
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

    if (content) {
      resolveHeroVideoFile(content);
      resolveSanityImages(content);
    }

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
