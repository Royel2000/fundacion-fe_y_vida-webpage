import type { APIRoute } from 'astro';
import Stripe from 'stripe';

export const prerender = false;

const secretKey = process.env.STRIPE_SECRET_KEY ?? import.meta.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? import.meta.env.STRIPE_WEBHOOK_SECRET;
const stripe = secretKey ? new Stripe(secretKey) : null;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function donationSummary(event: Stripe.Event) {
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    return {
      event: event.type,
      id: session.id,
      mode: session.mode,
      paymentStatus: session.payment_status,
      amount: session.amount_total,
      currency: session.currency,
      email: session.customer_details?.email ?? null,
      metadata: session.metadata ?? null,
    };
  }

  if (event.type === 'invoice.paid') {
    const invoice = event.data.object as Stripe.Invoice;
    return {
      event: event.type,
      id: invoice.id,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      email: invoice.customer_email ?? null,
      subscription: typeof invoice.parent?.subscription_details?.subscription === 'string'
        ? invoice.parent.subscription_details.subscription
        : null,
    };
  }

  if (event.type === 'charge.refunded') {
    const charge = event.data.object as Stripe.Charge;
    return {
      event: event.type,
      id: charge.id,
      amount: charge.amount_refunded,
      currency: charge.currency,
      email: charge.billing_details?.email ?? null,
    };
  }

  return { event: event.type, id: event.id };
}

export const POST: APIRoute = async ({ request }) => {
  if (!stripe || !webhookSecret) {
    return json({ error: 'webhook_not_configured' }, 503);
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return json({ error: 'missing_signature' }, 400);
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.warn('[stripe] Firma de webhook inválida.', error);
    return json({ error: 'invalid_signature' }, 400);
  }

  // Registro en los logs de Vercel. Aquí se puede agregar correo o base de datos.
  console.log('[stripe] donativo', JSON.stringify(donationSummary(event)));

  return json({ received: true });
};
