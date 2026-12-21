import type { Locale } from '../data/content/types';

export const notesUi: Record<
  Locale,
  { readMore: string; back: string; empty: string; notes: string }
> = {
  es: {
    readMore: 'Leer nota',
    back: 'Volver a notas',
    empty: 'Todavía no hay notas publicadas.',
    notes: 'Notas',
  },
  en: {
    readMore: 'Read note',
    back: 'Back to notes',
    empty: 'No notes have been published yet.',
    notes: 'Notes',
  },
};

export function formatNoteDate(value: string, locale: Locale): string {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
