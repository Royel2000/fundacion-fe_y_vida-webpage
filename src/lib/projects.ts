import type { Locale } from '../data/content/types';
import {
  sanityImageUrl,
  sanityQuery,
  type SanityImage,
} from './sanityClient';

export type ProjectImage = SanityImage;
export type ProjectPhase = 'upcoming' | 'active' | 'completed';

export interface Project {
  _id: string;
  title: string;
  startDate: string;
  endDate?: string;
  completed?: boolean;
  reportDate?: string;
  status?: string;
  location?: string;
  description: string;
  results?: string;
  image?: ProjectImage | null;
  imageFit?: 'cover' | 'contain';
  logo?: ProjectImage | null;
  gallery?: ProjectImage[];
  resultsImages?: ProjectImage[];
  needs?: string[];
  resourcesUsed?: string[];
  goalAmount?: number;
  goalCurrency?: 'usd' | 'mxn';
  raisedAmount?: number;
  phase: ProjectPhase;
}

export const projectsUi: Record<
  Locale,
  {
    empty: string;
    resultsEyebrow: string;
    resultsTitle: string;
    resultsDescription: string;
    resultsBadge: string;
    resultsEmpty: string;
    resultsCta: string;
  }
> = {
  es: {
    empty: 'Todavía no hay próximos proyectos publicados.',
    resultsEyebrow: 'Impacto',
    resultsTitle: 'Resultados de la comunidad',
    resultsDescription:
      'Cada brigada deja una huella. Aquí publicamos lo que logramos juntos.',
    resultsBadge: 'Resultados',
    resultsEmpty: 'Todavía no hay resultados publicados.',
    resultsCta: 'Ver todos los proyectos',
  },
  en: {
    empty: 'No upcoming projects have been published yet.',
    resultsEyebrow: 'Impact',
    resultsTitle: 'Community results',
    resultsDescription:
      'Every brigade leaves a mark. Here we share what we achieved together.',
    resultsBadge: 'Results',
    resultsEmpty: 'No results have been published yet.',
    resultsCta: 'See all projects',
  },
};

const projection = `{
  _id,
  title,
  startDate,
  endDate,
  completed,
  reportDate,
  status,
  location,
  description,
  results,
  image,
  imageFit,
  logo,
  gallery,
  resultsImages,
  needs,
  resourcesUsed,
  goalAmount,
  goalCurrency,
  raisedAmount
}`;

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getProjectPhase(
  project: Omit<Project, 'phase'>,
  today = todayISO(),
): ProjectPhase {
  if (project.completed || (project.endDate && project.endDate < today)) {
    return 'completed';
  }

  return project.startDate > today ? 'upcoming' : 'active';
}

export interface ProjectGroups {
  upcoming: Project[];
  active: Project[];
  completed: Project[];
  featured: Project | null;
}

export function partitionProjects(
  projects: Project[] | null,
  today = todayISO(),
): ProjectGroups {
  const empty: ProjectGroups = {
    upcoming: [],
    active: [],
    completed: [],
    featured: null,
  };

  if (!projects) return empty;

  const upcoming = projects.filter(
    (project) => getProjectPhase(project, today) === 'upcoming',
  );
  const active = projects.filter(
    (project) => getProjectPhase(project, today) === 'active',
  );
  const completed = projects
    .filter((project) => getProjectPhase(project, today) === 'completed')
    .sort((a, b) =>
      resultDate(b).localeCompare(resultDate(a)),
    );
  const completedWithResults = completed.filter((project) =>
    Boolean(project.results),
  );

  const featured =
    upcoming[0] ??
    completedWithResults[0] ??
    active[active.length - 1] ??
    null;

  return { upcoming, active, completed, featured };
}

function resultDate(project: Project): string {
  return project.reportDate ?? project.endDate ?? project.startDate;
}

export async function fetchProjects(locale: Locale): Promise<Project[] | null> {
  const projects = await sanityQuery<Omit<Project, 'phase'>[]>(
    `*[_type == "project" && locale == $locale] | order(startDate asc, _createdAt asc) ${projection}`,
    { locale },
  );

  if (!projects) return null;

  const today = todayISO();
  return projects.map((project) => ({
    ...project,
    phase: getProjectPhase(project, today),
  }));
}

export function projectImageUrl(
  image: ProjectImage | null | undefined,
  width = 1200,
): string | null {
  return sanityImageUrl(image, width);
}

export function formatSimpleDate(
  value: string | undefined,
  locale: Locale,
): string {
  if (!value) return '';

  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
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

export function formatFeaturedStat(
  project: Project | null,
  locale: Locale,
): { value: string; label: string } | null {
  if (!project) return null;

  const parse = (value?: string) => {
    if (!value) return null;
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const isResult = project.phase === 'completed' && Boolean(project.results);
  const dateValue = isResult ? resultDate(project) : project.startDate;
  const start = parse(dateValue);
  if (!start) return null;

  const end = isResult ? null : parse(project.endDate);
  const tag = locale === 'es' ? 'es-MX' : 'en-US';
  const monthYear = new Intl.DateTimeFormat(tag, {
    month: 'long',
    year: 'numeric',
  }).format(start);
  const short = (date: Date) =>
    new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short' })
      .format(date)
      .replace('.', '');

  let value = short(start);
  let context = isResult ? String(start.getFullYear()) : monthYear;

  if (end && dateValue !== project.endDate) {
    const sameYear = start.getFullYear() === end.getFullYear();

    if (sameYear && start.getMonth() === end.getMonth()) {
      value = `${start.getDate()}–${end.getDate()}`;
    } else if (sameYear) {
      value = `${short(start)} – ${short(end)}`;
      context = String(start.getFullYear());
    } else {
      value = `${short(start)} ${start.getFullYear()} – ${short(end)} ${end.getFullYear()}`;
      context = '';
    }
  }

  const label = [
    isResult ? projectsUi[locale].resultsBadge : null,
    context,
    project.title,
  ]
    .filter(Boolean)
    .join(' · ');

  return { value, label };
}

export function projectSlug(project: Pick<Project, '_id'>): string {
  return project._id.replace(/^project-/, '').replace(/-(es|en)$/, '');
}

export function projectHref(locale: Locale, project: Pick<Project, '_id'>): string {
  const base = locale === 'es' ? '/proyectos' : '/en/projects';
  return `${base}/${projectSlug(project)}`;
}

/** Todas las fotos del proyecto (portada, galería y resultados), sin duplicados. */
export function projectImages(project: Project): ProjectImage[] {
  const all = [
    ...(project.image ? [project.image] : []),
    ...(project.gallery ?? []),
    ...(project.resultsImages ?? []),
  ];

  const seen = new Set<string>();

  return all.filter((image) => {
    const key = image?.asset?._ref ?? JSON.stringify(image);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
