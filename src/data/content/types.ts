export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export const pageKeys = [
  'home',
  'about',
  'programs',
  'projects',
  'team',
  'contact',
  'donate',
  'notes',
  'privacy',
  'terms',
  'refunds',
  'gallery',
] as const;
export type PageKey = (typeof pageKeys)[number];

export interface NavItem {
  label: string;
  page: PageKey;
}

export interface MetaCopy {
  title: string;
  description: string;
}

export interface SiteInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  donationUrl: string;
  donationProvider: string;
  zelleUrl: string;
  donationEmail: string;
  brandSubtitle: string;
  /** URL resuelta desde Sanity para el logo principal. */
  logoUrl?: string;
  /** URL resuelta desde Sanity para el logo sobre fondo oscuro. */
  logoLightUrl?: string;
  /** URL resuelta desde Sanity para la imagen Open Graph. */
  ogImageUrl?: string;
  /** URL resuelta desde Sanity para el favicon. */
  faviconUrl?: string;
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
  navigation: NavItem[];
}

export interface CommonCopy {
  home: string;
  contact: string;
  donate: string;
  menuOpen: string;
  primaryNav: string;
  breadcrumb: string;
  wantSupport: string;
  seeProjects: string;
  supportProgram: string;
  waysToDonate: string;
  donateNow: string;
  openZelle: string;
  moreInfo: string;
  volunteer: string;
  learnMore: string;
  email: string;
  location: string;
  beneficiary: string;
  language: string;
  joinUs: string;
}

export type HeroBackgroundSource = 'image' | 'local' | 'youtube';

export interface HeroBackground {
  source: HeroBackgroundSource;
  /** Ruta o URL de un video propio, por ejemplo `/videos/hero.mp4`. */
  localUrl: string;
  /** URL de YouTube normal, corta, embed o Shorts. */
  youtubeUrl: string;
}

export interface HomeCopy {
  hero: {
    titleTop: string;
    titleBottom: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    backgroundVideo?: HeroBackground;
    /** URL resuelta desde Sanity para la imagen de fondo del hero. */
    backgroundImageUrl?: string;
    backgroundImageAlt?: string;
  };
  video?: {
    youtubeUrl: string;
  };
  about: {
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    paragraph: string;
    missionTitle: string;
    mission: string;
    visionTitle: string;
    vision: string;
    imageAlt: string;
    imageCaption: string;
    /** URL resuelta desde Sanity para la imagen principal de Inicio/Nosotros. */
    imageUrl?: string;
    /** URLs resueltas desde Sanity para las dos imágenes secundarias. */
    galleryUrls?: string[];
    focus: string[];
    processTitle: string;
    processDescription: string;
  };
  programs: {
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    cardCta: string;
    imageAltPrefix: string;
  };
  project: {
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    cta: string;
    badge: string;
    date: string;
    projectTitle: string;
    projectDescription: string;
    needs: string[];
    donateCta: string;
    imageAlt: string;
    /** URL resuelta desde Sanity para la imagen de respaldo del proyecto destacado. */
    imageUrl?: string;
  };
  team: {
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    imageAltPrefix: string;
  };
  faq: {
    eyebrow: string;
    index: string;
    title: string;
    description: string;
  };
  donate: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    secureBefore: string;
    secureAfter: string;
    inKindTitle: string;
    inKind: string;
    volunteerTitle: string;
    volunteer: string;
    waysTitle: string;
    waysDescription: string;
  };
  upcoming: {
    eyebrow: string;
    title: string;
    cta: string;
  };
}

export interface PageCopy {
  eyebrow: string;
  index: string;
  headerTitle: string;
  headerDescription: string;
  ctaTitle?: string;
  ctaDescription?: string;
}

export interface ContactPageCopy extends PageCopy {
  sectionTitle: string;
  sectionDescription: string;
  emailLabel: string;
  locationLabel: string;
  donateCta: string;
}

export interface DonatePageCopy extends PageCopy {
  onlineEyebrow: string;
  onlineTitle: string;
  onlineDescription: string;
  onlineCta: string;
  secureBefore: string;
  zelleEyebrow: string;
  zelleTitle: string;
  zelleDescription: string;
  beneficiaryLabel: string;
  beneficiary: string;
  emailLabel: string;
  zelleCta: string;
  zelleNote: string;
  paypalEyebrow: string;
  paypalTitle: string;
  paypalDescription: string;
  paypalCta: string;
  paypalNote: string;
  helpBefore: string;
  helpAfter: string;
}

export interface DonationFormCopy {
  eyebrow: string;
  title: string;
  description: string;
  oneTime: string;
  monthly: string;
  frequencyLabel: string;
  amountLabel: string;
  customLabel: string;
  customPlaceholder: string;
  currencyLabel: string;
  continueCta: string;
  processingCta: string;
  changeAmount: string;
  donateAgain: string;
  secureNote: string;
  monthlyNote: string;
  error: string;
  invalidAmount: string;
  configMissing: string;
  successTitle: string;
  successDescription: string;
  otherWaysEyebrow: string;
  otherWaysTitle: string;
  otherWaysDescription: string;
}

export interface FooterCopy {
  description: string;
  indexTitle: string;
  programsTitle: string;
  contactTitle: string;
  programLinks: string[];
  volunteer: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Program {
  title: string;
  description: string;
  icon: 'food' | 'education' | 'disaster' | 'water';
  imageUrl?: string;
  imageAlt?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  /** Ruta local de respaldo (legado). */
  image?: string;
  /** URL resuelta desde Sanity para la foto del integrante. */
  photoUrl?: string;
  photoAlt?: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface WayToHelp {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface HistoryCopy {
  eyebrow: string;
  title: string;
  intro: string;
  paragraphs: string[];
  /** URLs resueltas desde Sanity (orden: principal, cuadrada, cuadrada, panorámica). */
  imageUrls?: string[];
  milestones: Stat[];
  together: {
    title: string;
    subtitle: string;
  };
  closing: string;
}

export interface UpcomingProject {
  title: string;
  location: string;
  status: string;
  description: string;
  /** Ruta local de respaldo (legado). */
  image?: string;
  imageUrl?: string;
  imageFit: 'cover' | 'contain';
  /** Ruta local de respaldo (legado). */
  logo?: string;
  logoUrl?: string;
  /** Rutas locales de respaldo (legado). */
  gallery?: string[];
  galleryUrls?: string[];
}

export interface ContactReason {
  title: string;
  description: string;
  subject: string;
}

export interface SiteContent {
  site: SiteInfo;
  meta: Record<PageKey, MetaCopy>;
  common: CommonCopy;
  home: HomeCopy;
  pages: {
    about: PageCopy;
    programs: PageCopy;
    projects: PageCopy;
    team: PageCopy;
    contact: ContactPageCopy;
    donate: DonatePageCopy;
    notes: PageCopy;
  };
  donationForm: DonationFormCopy;
  footer: FooterCopy;
  values: string[];
  stats: Stat[];
  programs: Program[];
  team: TeamMember[];
  steps: Step[];
  waysToHelp: WayToHelp[];
  faqs: FAQ[];
  history: HistoryCopy;
  upcomingProjects: UpcomingProject[];
  contactReasons: ContactReason[];
}
