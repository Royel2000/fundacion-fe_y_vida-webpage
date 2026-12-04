import type { Locale } from './i18n';

export const donationCurrencies = ['usd', 'mxn'] as const;
export type DonationCurrency = (typeof donationCurrencies)[number];

export const donationFrequencies = ['once', 'monthly'] as const;
export type DonationFrequency = (typeof donationFrequencies)[number];

export const donationPresets: Record<DonationCurrency, number[]> = {
  usd: [25, 50, 100, 250],
  mxn: [500, 1000, 2000, 5000],
};

export const donationLimits: Record<DonationCurrency, { min: number; max: number }> = {
  usd: { min: 5, max: 10000 },
  mxn: { min: 100, max: 100000 },
};

export const donationProductName: Record<Locale, string> = {
  es: 'Donativo a Fundación Fe y Vida',
  en: 'Donation to Fundación Fe y Vida',
  pt: 'Doação para Fundação Fe y Vida',
  fr: 'Don à Fundación Fe y Vida',
  de: 'Spende an Fundación Fe y Vida',
};

export const donationProductDescription: Record<
  Locale,
  { once: string; monthly: string }
> = {
  es: {
    once: 'Donativo único para apoyar los programas de la fundación.',
    monthly: 'Donativo mensual para apoyar los programas de la fundación.',
  },
  en: {
    once: 'One-time donation to support the foundation programs.',
    monthly: 'Monthly donation to support the foundation programs.',
  },
  pt: {
    once: 'Doação única para apoiar os programas da fundação.',
    monthly: 'Doação mensal para apoiar os programas da fundação.',
  },
  fr: {
    once: 'Don unique pour soutenir les programmes de la fondation.',
    monthly: 'Don mensuel pour soutenir les programmes de la fondation.',
  },
  de: {
    once: 'Einmalige Spende zur Unterstützung der Programme der Stiftung.',
    monthly: 'Monatliche Spende zur Unterstützung der Programme der Stiftung.',
  },
};

export function isDonationCurrency(value: unknown): value is DonationCurrency {
  return typeof value === 'string' && donationCurrencies.includes(value as DonationCurrency);
}

export function isDonationFrequency(value: unknown): value is DonationFrequency {
  return typeof value === 'string' && donationFrequencies.includes(value as DonationFrequency);
}

export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}
