import type { APIRoute } from 'astro';
import { PaymentStatus } from '@mollie/api-client';
import { ORDER_WEBHOOK_URL } from 'astro:env/server';
import { mollie, type OrderMeta } from '../../lib/mollie';
import { courseIdsFor } from '../../lib/catalog';
import { enrollAll } from '../../lib/flowsparks';

export const prerender = false;

/**
 * Mollie roept deze URL aan bij elke statuswijziging, met alleen het betaal-ID.
 * We halen de betaling zelf op bij Mollie, dus een vervalst verzoek kan niets aanrichten.
 * Mollie kan dezelfde melding vaker sturen; met metadata.done voorkomen we dubbele inschrijvingen.
 */
export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData().catch(() => null);
  const id = form?.get('id');
  if (typeof id !== 'string' || !id.startsWith('tr_')) return new Response('ongeldig id', { status: 400 });

  const client = mollie();
  const payment = await client.payments.get(id);
  const meta = payment.metadata as OrderMeta | null;

  if (payment.status !== PaymentStatus.paid || !meta || meta.done) return new Response('ok');

  const courses = await courseIdsFor(meta.t);
  const missing = courses.filter((c) => !c.courseId);
  const results = await enrollAll(
    meta.d.map((email) => ({ email, bedrijf: meta.b })),
    courses.filter((c) => c.courseId).map((c) => c.courseId!),
  );
  const failed = results.filter((r) => !r.ok);

  // Alleen als alles gelukt is markeren we de order als afgehandeld; anders probeert Mollie het later opnieuw
  // en kan het team in de logs zien wat er misging.
  if (!failed.length && !missing.length) {
    await client.payments.update(id, { metadata: { ...meta, done: true } });
  }

  if (ORDER_WEBHOOK_URL) {
    await fetch(ORDER_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        type: 'order.paid',
        ref: meta.ref,
        paymentId: id,
        bedrag: payment.amount,
        bedrijf: meta.b,
        kvk: meta.k,
        besteller: { naam: meta.n, email: meta.e },
        deelnemers: meta.d,
        trainingen: courses,
        zonderFlowsparksId: missing.map((c) => c.titel),
        fouten: failed,
      }),
    }).catch((e) => console.error('[order-webhook]', e));
  }

  if (missing.length) console.warn('[mollie-webhook] trainingen zonder flowsparksCourseId:', missing.map((c) => c.id));
  if (failed.length) {
    console.error('[mollie-webhook] inschrijven mislukt', failed);
    return new Response('inschrijven deels mislukt', { status: 500 });
  }
  return new Response('ok');
};
