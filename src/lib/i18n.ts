import {
  defaultLocale,
  locales,
  pageKeys,
  type Locale,
  type PageKey,
} from '../data/content/types';

export { defaultLocale, locales, pageKeys };
export type { Locale, PageKey };

export const localeLabels: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
};

export const htmlLang: Record<Locale, string> = {
  es: 'es-MX',
  en: 'en',
  pt: 'pt-BR',
  fr: 'fr',
  de: 'de',
};

export const routes: Record<Locale, Record<PageKey, string>> = {
  es: {
    home: '/',
    about: '/nosotros',
    programs: '/programas',
    projects: '/proyectos',
    team: '/equipo',
    contact: '/contacto',
    donate: '/donar',
  },
  en: {
    home: '/en',
    about: '/en/about',
    programs: '/en/programs',
    projects: '/en/projects',
    team: '/en/team',
    contact: '/en/contact',
    donate: '/en/donate',
  },
  pt: {
    home: '/pt',
    about: '/pt/sobre',
    programs: '/pt/programas',
    projects: '/pt/projetos',
    team: '/pt/equipe',
    contact: '/pt/contato',
    donate: '/pt/doar',
  },
  fr: {
    home: '/fr',
    about: '/fr/a-propos',
    programs: '/fr/programmes',
    projects: '/fr/projets',
    team: '/fr/equipe',
    contact: '/fr/contact',
    donate: '/fr/faire-un-don',
  },
  de: {
    home: '/de',
    about: '/de/ueber-uns',
    programs: '/de/programme',
    projects: '/de/projekte',
    team: '/de/team',
    contact: '/de/kontakt',
    donate: '/de/spenden',
  },
};

export function localizePath(locale: Locale, page: PageKey): string {
  return routes[locale][page];
}

export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export function getLocaleFromPath(pathname: string): Locale {
  const [segment] = normalizePath(pathname).split('/').filter(Boolean);
  return locales.includes(segment as Locale) ? (segment as Locale) : defaultLocale;
}

export function getPageFromPath(pathname: string): PageKey | null {
  const normalized = normalizePath(pathname);

  for (const locale of locales) {
    for (const page of pageKeys) {
      if (routes[locale][page] === normalized) return page;
    }
  }

  return null;
}

export interface AlternateLink {
  locale: Locale;
  label: string;
  hreflang: string;
  href: string;
}

export function getAlternateLinks(page: PageKey, site: URL | string): AlternateLink[] {
  return locales.map((locale) => ({
    locale,
    label: localeLabels[locale],
    hreflang: htmlLang[locale],
    href: new URL(routes[locale][page], site).href,
  }));
}

export function getStaticLocalePaths(locale: Locale) {
  return pageKeys.map((page) => ({
    params: { lang: locale, page: page === 'home' ? undefined : routes[locale][page].split('/').pop() },
  }));
}
