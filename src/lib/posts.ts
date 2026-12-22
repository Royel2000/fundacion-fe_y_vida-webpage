import type { PortableTextBlock } from '@portabletext/types';
import type { Locale } from '../data/content/types';
import {
  sanityImageUrl,
  sanityQuery,
  type SanityImage,
} from './sanityClient';

export type NoteImage = SanityImage;

export interface NoteListItem {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  location?: string;
  coverImage?: NoteImage | null;
}

export interface Note extends NoteListItem {
  body?: PortableTextBlock[];
}

const listProjection = `{
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  location,
  coverImage
}`;

const detailProjection = `{
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  location,
  coverImage,
  body
}`;

export async function fetchNotes(locale: Locale): Promise<NoteListItem[]> {
  const notes = await sanityQuery<NoteListItem[]>(
    `*[_type == "post" && locale == $locale && defined(slug.current)] | order(publishedAt desc) ${listProjection}`,
    { locale },
  );

  return notes ?? [];
}

export async function fetchNote(
  locale: Locale,
  slug: string,
): Promise<Note | null> {
  return sanityQuery<Note>(
    `*[_type == "post" && locale == $locale && slug.current == $slug][0] ${detailProjection}`,
    { locale, slug },
  );
}

export function noteImageUrl(
  image: NoteImage | null | undefined,
  width = 1200,
): string | null {
  return sanityImageUrl(image, width);
}
