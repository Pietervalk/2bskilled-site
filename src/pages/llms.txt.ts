import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { euro, isTestomgeving, PRODUCTIE_HOST, site } from '../data/site';

/**
 * /llms.txt: een korte, feitelijke samenvatting voor AI-modellen (zie llmstxt.org).
 * Wordt bij elke build opnieuw gemaakt uit dezelfde content als de site.
 */
export const GET: APIRoute = async () => {
  const oplossingen = (await getCollection('oplossingen')).sort((a, b) => a.data.volgorde - b.data.volgorde);
  const trainingen = await getCollection('trainingen', (t) => t.data.actief);

  const body = [
    `# ${site.bedrijf}`,
    '',
    `> ${site.bedrijf} is een Nederlandse kennispartner uit ${site.plaats}. We helpen organisaties en medewerkers bij te blijven met eenvoudige digitale leeroplossingen: e-learning, online toolboxen, kennisplatforms en maatwerk, op het gebied van AI, veiligheid, certificering, arbo, ISO, informatiebeveiliging, sociale veiligheid en onboarding.`,
    '',
    `Contact: ${site.email}, ${site.telefoon}. Adres: ${site.straat}, ${site.postcode} ${site.plaats}. KvK ${site.kvk}.`,
    '',
    '## Oplossingen (per uitdaging)',
    '',
    ...oplossingen.map((o) => `- [${o.data.titel}](${site.url}/oplossingen/${o.id}): Situatie: "${o.data.trigger}". Resultaat: ${o.data.doel}.`),
    '',
    '## Trainingen (online te bestellen of op aanvraag)',
    '',
    ...trainingen.map((t) => `- [${t.data.titel}](${site.url}/trainingen/${t.id}): ${t.data.korteOmschrijving} ${t.data.prijs ? `Prijs ${euro(t.data.prijs)} excl. btw per deelnemer.` : 'Prijs op aanvraag.'}`),
    '',
    '## Bestellen',
    '',
    `- Losse trainingen voor 1 tot ${site.maxDeelnemersOnline} deelnemers: online bestellen en betalen via ${site.url}/trainingen. Deelnemers krijgen direct een inlog.`,
    `- Grotere groepen, bestellen op factuur of maatwerk: ${site.url}/contact`,
    '',
  ].join('\n');

  return new Response(isTestomgeving ? `# TESTOMGEVING – de echte site is https://${PRODUCTIE_HOST}\n\n${body}` : body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
