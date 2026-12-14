import type { APIRoute } from 'astro';
import { Locale } from '@mollie/api-client';
import { SITE_URL } from 'astro:env/server';
import { buildOrder } from '../../lib/catalog';
import { mollie, metaSize, MAX_META_BYTES, type OrderMeta } from '../../lib/mollie';
import { site } from '../../data/site';

export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Ongeldige aanvraag.' }, 400);
  }

  const bedrijf = str(body.bedrijf);
  const naam = str(body.naam);
  const email = str(body.email).toLowerCase();
  const kvk = str(body.kvk, 8);
  const deelnemers = [...new Set((Array.isArray(body.deelnemers) ? body.deelnemers : []).map((m) => str(m, 120).toLowerCase()).filter(Boolean))];
  const trainingen = (Array.isArray(body.trainingen) ? body.trainingen : []).map((t) => str(t, 80)).filter(Boolean);

  if (!bedrijf || !naam || !EMAIL.test(email)) return json({ error: 'Vul bedrijfsnaam, naam en een geldig e-mailadres in.' }, 400);
  if (!deelnemers.length || deelnemers.some((m) => !EMAIL.test(m))) return json({ error: 'Controleer de e-mailadressen van de deelnemers.' }, 400);
  if (deelnemers.length > site.maxDeelnemersOnline) return json({ error: 'Meer dan 10 deelnemers? Vraag een offerte aan.' }, 400);
  if (!trainingen.length) return json({ error: 'Je winkelwagen is leeg.' }, 400);

  let order;
  try {
    order = await buildOrder(trainingen, deelnemers.length);
  } catch (e) {
    return json({ error: (e as Error).message }, 400);
  }

  const ref = `2BS-${Date.now().toString(36).toUpperCase()}`;
  const metadata: OrderMeta = { ref, b: bedrijf, n: naam, e: email, d: deelnemers, t: order.lines.map((l) => l.id), ...(kvk ? { k: kvk } : {}) };
  if (metaSize(metadata) > MAX_META_BYTES) return json({ error: 'Deze bestelling is te groot voor online afrekenen. Vraag een offerte aan.' }, 400);

  const base = SITE_URL.replace(/\/$/, '');
  const isLocal = /localhost|127\.0\.0\.1/.test(base);

  try {
    const payment = await mollie().payments.create({
      amount: { currency: 'EUR', value: order.totaal.toFixed(2) },
      description: `2bSkilled ${ref} – ${order.lines.length} training(en), ${deelnemers.length} deelnemer(s)`,
      redirectUrl: `${base}/bedankt?ref=${ref}`,
      // Mollie kan localhost niet bereiken; lokaal test je de webhook met een tunnel (zie README).
      ...(isLocal ? {} : { webhookUrl: `${base}/api/mollie-webhook` }),
      locale: Locale.nl_NL,
      metadata,
    });
    const checkoutUrl = payment.getCheckoutUrl();
    if (!checkoutUrl) throw new Error('Geen checkout-URL van Mollie ontvangen.');
    return json({ checkoutUrl, ref });
  } catch (e) {
    console.error('[checkout]', e);
    return json({ error: 'Afrekenen is nu niet mogelijk. Probeer het later opnieuw of neem contact met ons op.' }, 502);
  }
};
