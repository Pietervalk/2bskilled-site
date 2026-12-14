import type { APIRoute } from 'astro';
import { CONTACT_WEBHOOK_URL } from 'astro:env/server';

export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/**
 * Contact- en offerteaanvragen (ook "bestellen op factuur").
 * Stuurt de aanvraag door naar CONTACT_WEBHOOK_URL: bijvoorbeeld een HubSpot-, ActiveCampaign-,
 * Make- of Zapier-webhook die er een contact/deal van maakt en het team mailt.
 */
export const POST: APIRoute = async ({ request }) => {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return new Response('Ongeldige aanvraag', { status: 400 });
  }
  if (str(b.website)) return new Response('ok'); // honeypot: bots vullen dit verborgen veld in

  const aanvraag = {
    type: 'contact',
    naam: str(b.naam, 120),
    organisatie: str(b.organisatie, 160),
    email: str(b.email, 160).toLowerCase(),
    telefoon: str(b.telefoon, 40),
    soort: str(b.type, 60),
    aantalMedewerkers: str(b.aantal, 20),
    interesse: (Array.isArray(b.interesse) ? b.interesse : []).map((x) => str(x, 60)).slice(0, 20),
    bericht: str(b.bericht, 4000),
    akkoordPrivacy: b.akkoord === 'on' || b.akkoord === true,
    ontvangen: new Date().toISOString(),
  };
  if (!aanvraag.naam || !aanvraag.organisatie || !EMAIL.test(aanvraag.email) || !aanvraag.akkoordPrivacy) {
    return new Response('Verplichte velden ontbreken', { status: 400 });
  }

  if (!CONTACT_WEBHOOK_URL) {
    console.warn('[contact] CONTACT_WEBHOOK_URL ontbreekt; aanvraag alleen gelogd:', aanvraag);
    return new Response('ok');
  }
  const r = await fetch(CONTACT_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(aanvraag),
  }).catch((e) => {
    console.error('[contact]', e);
    return null;
  });
  if (!r?.ok) return new Response('Doorsturen mislukt', { status: 502 });
  return new Response('ok');
};
