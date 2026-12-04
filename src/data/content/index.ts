import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { pt } from './pt';
import type { Locale, SiteContent } from './types';
import { fetchSanityContent, mergeContent } from '../../lib/sanity';

export const localContent: Record<Locale, SiteContent> = { es, en, pt, fr, de };

const contentCache = new Map<Locale, Promise<SiteContent>>();

export function getContent(locale: Locale): Promise<SiteContent> {
  const cached = contentCache.get(locale);
  if (cached) return cached;

  const content = fetchSanityContent(locale)
    .then((remote) => (remote ? mergeContent(localContent[locale], remote) : localContent[locale]))
    .catch(() => localContent[locale]);

  contentCache.set(locale, content);
  return content;
}

export type { Locale, PageKey, SiteContent } from './types';
