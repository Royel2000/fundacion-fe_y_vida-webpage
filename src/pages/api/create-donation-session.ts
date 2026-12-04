import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { localizePath, locales, type Locale } from '../../lib/i18n';
import {
  donationLimits,
  donationProductDescription,
  donationProductName,
  isDonationCurrency,
  isDonationFrequency,
  toMinorUnits,
} from '../../lib/donations';

export const prerender = false;

const secretKey = process.env.STRIPE_SECRET_KEY ?? import.meta.env.STRIPE_SECRET_KEY;
const stripe = secretKey ? new Stripe(secretKey) : null;

const stripeLocales: Record<Locale, 'es' | 'en' | 'pt' | 'fr' | 'de'> = {
  es: 'es',
  en: 'en',
  pt: 'pt',
  fr: 'fr',
  de: 'de',
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.includes(value as Locale);
}

export const POST: APIRoute = async ({ request }) => {
  if (!stripe) {
    return json({ error: 'stripe_not_configured' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_request' }, 400);
  }

  if (!body || typeof body !== 'object') {
    return json({ error: 'invalid_request' }, 400);
  }

  const {
    amount,
    currency,
    frequency,
    locale: rawLocale,
  } = body as {
    amount?: unknown;
    currency?: unknown;
    frequency?: unknown;
    locale?: unknown;
  };

  const locale: Locale = isLocale(rawLocale) ? rawLocale : 'es';

  if (!isDonationCurrency(currency) || !isDonationFrequency(frequency)) {
    return json({ error: 'invalid_request' }, 400);
  }

  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return json({ error: 'invalid_amount' }, 400);
  }

  const limits = donationLimits[currency];
  if (amount < limits.min || amount > limits.max) {
    return json({ error: 'invalid_amount' }, 400);
  }

  const unitAmount = toMinorUnits(amount);
  const description = donationProductDescription[locale][frequency];
  const origin = new URL(request.url).origin;
  const donatePath = localizePath(locale, 'donate');
  const returnUrl = `${origin}${donatePath}?donation=success&session_id={CHECKOUT_SESSION_ID}`;
  const metadata = {
    donation: 'true',
    locale,
    frequency,
    currency,
  };

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded_page',
      mode: frequency === 'monthly' ? 'subscription' : 'payment',
      submit_type: frequency === 'monthly' ? 'subscribe' : 'donate',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: unitAmount,
            product_data: {
              name: donationProductName[locale],
              description,
            },
            ...(frequency === 'monthly'
              ? { recurring: { interval: 'month' as const } }
              : {}),
          },
        },
      ],
      locale: stripeLocales[locale],
      return_url: returnUrl,
      redirect_on_completion: 'if_required',
      billing_address_collection: 'auto',
      ...(frequency === 'monthly'
        ? {
            subscription_data: {
              description,
              metadata,
            },
          }
        : {
            customer_creation: 'if_required' as const,
            payment_intent_data: {
              description,
              metadata,
            },
          }),
      metadata,
    });

    if (!session.client_secret) {
      return json({ error: 'checkout_unavailable' }, 500);
    }

    return json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error('Stripe Checkout Session error:', error);
    return json({ error: 'stripe_error' }, 500);
  }
};
