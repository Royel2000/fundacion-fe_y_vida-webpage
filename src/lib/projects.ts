import type { Locale } from '../data/content/types';
import {
  sanityImageUrl,
  sanityQuery,
  type SanityImage,
} from './sanityClient';

export type ProjectImage = SanityImage;

export interface Project {
  _id: string;
  title: string;
  startDate: string;
  endDate?: string;
  status?: string;
  location?: string;
  description: string;
  image?: ProjectImage | null;
  imageFit?: 'cover' | 'contain';
  logo?: ProjectImage | null;
  gallery?: ProjectImage[];
  needs?: string[];
}

export const projectsUi: Record<Locale, { empty: string }> = {
  es: { empty: 'Todavía no hay proyectos publicados.' },
  en: { empty: 'No projects have been published yet.' },
};

const projection = `{
  _id,
  title,
  startDate,
  endDate,
  status,
  location,
  description,
  image,
  imageFit,
  logo,
  gallery,
  needs
}`;

export async function fetchProjects(locale: Locale): Promise<Project[] | null> {
  const projects = await sanityQuery<Project[]>(
    `*[_type == "project" && locale == $locale] | order(startDate asc, _createdAt asc) ${projection}`,
    { locale },
  );

  if (!projects) return null;

  const today = new Date().toISOString().slice(0, 10);

  return projects.filter((project) => !project.endDate || project.endDate >= today);
}

export function projectImageUrl(
  image: ProjectImage | null | undefined,
  width = 1200,
): string | null {
  return sanityImageUrl(image, width);
}

export function formatProjectDates(
  startDate: string,
  endDate: string | undefined,
  locale: Locale,
): string {
  const parse = (value?: string) => {
    if (!value) return null;
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const start = parse(startDate);
  const end = parse(endDate);

  if (!start) return '';

  const tag = locale === 'es' ? 'es-MX' : 'en-US';
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(tag, options).format(date);

  if (!end || startDate === endDate) {
    return format(start, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  const sameMonth =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth();

  if (sameMonth) {
    return locale === 'es'
      ? `${start.getDate()}–${end.getDate()} de ${format(start, { month: 'long' })} de ${start.getFullYear()}`
      : `${format(start, { month: 'long' })} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`;
  }

  return `${format(start, { day: 'numeric', month: 'long', year: 'numeric' })} – ${format(
    end,
    { day: 'numeric', month: 'long', year: 'numeric' },
  )}`;
}
