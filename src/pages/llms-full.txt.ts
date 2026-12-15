import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { euro, isTestomgeving, PRODUCTIE_HOST, site } from '../data/site';

/**
 * /llms-full.txt: de volledige productinformatie voor AI-assistenten (zie llmstxt.org).
 * Uitgebreide versie van /llms.txt, gemaakt uit dezelfde content als de site.
 * De 'controleren'-punten uit de trainingsbestanden komen hier nooit in.
 */
const talen: Record<string, string> = { nl: 'Nederlands', pl: 'Pools', en: 'Engels', de: 'Duits', fr: 'Frans' };
const lijst = (items: string[]) => items.map((x) => `- ${x}`);

export const GET: APIRoute = async () => {
  const oplossingen = (await getCollection('oplossingen')).sort((a, b) => a.data.volgorde - b.data.volgorde);
  const trainingen = (await getCollection('trainingen', (t) => t.data.actief)).sort((a, b) => a.data.titel.localeCompare(b.data.titel, 'nl'));
  const paginas = await getCollection('paginas');
  const faq = (await getCollection('faq')).sort((a, b) => a.data.volgorde - b.data.volgorde);

  const trainingTekst = async (t: (typeof trainingen)[number]) => {
    const d = t.data;
    const groep = await getEntry(d.oplossing);
    const feiten = [
      `Prijs: ${d.prijs ? `${euro(d.prijs)} excl. btw per deelnemer` : 'op aanvraag'}`,
      groep && `Onderwerp: ${groep.data.titel}`,
      d.duur && `Duur: ${d.duur}`,
      d.toegang && `Toegang: ${d.toegang}`,
      d.afronding && `Afronding: ${d.afronding}`,
      `Taal: ${d.taal.map((x) => talen[x] ?? x).join(', ')}`,
      d.kenmerken.length && `Kenmerken: ${d.kenmerken.join(', ')}`,
    ].filter(Boolean) as string[];
    return [
      `### ${d.titel}`,
      '',
      `URL: ${site.url}/trainingen/${t.id}`,
      ...feiten,
      '',
      d.korteOmschrijving,
      '',
      ...(t.body?.trim() ? [t.body.trim(), ''] : []),
      ...(d.voorWie ? ['Voor wie:', d.voorWie, ''] : []),
      ...(d.leerdoelen.length ? ['Na afloop kun je:', ...lijst(d.leerdoelen), ''] : []),
      ...(d.onderwerpen.length ? ['Onderwerpen:', ...lijst(d.onderwerpen), ''] : []),
      ...(d.werkwijze ? ['Werkwijze:', d.werkwijze, ''] : []),
      ...(d.faq.length ? ['Veelgestelde vragen:', ...d.faq.flatMap((f) => [`- V: ${f.vraag}`, `  A: ${f.antwoord}`]), ''] : []),
    ].join('\n');
  };

  const body = [
    `# ${site.bedrijf} – volledige informatie`,
    '',
    `> ${site.bedrijf} is een Nederlandse kennispartner uit ${site.plaats}. We helpen organisaties en medewerkers bij te blijven met eenvoudige digitale leeroplossingen: e-learning, online toolboxen, kennisplatforms en maatwerk, op het gebied van AI, veiligheid, certificering, arbo, ISO, informatiebeveiliging, sociale veiligheid en onboarding.`,
    '',
    `Korte versie: ${site.url}/llms.txt`,
    '',
    '## Bedrijfsgegevens',
    '',
    `- Naam: ${site.bedrijf}`,
    `- Adres: ${site.straat}, ${site.postcode} ${site.plaats}`,
    `- Contact: ${site.email}, ${site.telefoon}`,
    `- KvK: ${site.kvk}`,
    '- Opgericht: 2019',
    '- Kwaliteit: ISO 9001-gecertificeerd. De leeromgeving draait op een ISO 27001-gecertificeerd platform.',
    '',
    '## Bestellen',
    '',
    `- Losse trainingen voor 1 tot ${site.maxDeelnemersOnline} deelnemers: online bestellen en betalen via ${site.url}/trainingen. Deelnemers krijgen direct een inlog.`,
    `- Grotere groepen, bestellen op factuur, abonnementen of maatwerk: ${site.url}/contact`,
    '- Alle prijzen zijn exclusief btw.',
    '',
    '## Oplossingen (per uitdaging)',
    '',
    ...oplossingen.flatMap((o) => [`### ${o.data.titel}`, '', `URL: ${site.url}/oplossingen/${o.id}`, `Situatie: ${o.data.trigger}`, `Resultaat: ${o.data.doel}`, '']),
    '## Trainingen',
    '',
    ...(await Promise.all(trainingen.map(trainingTekst))),
    '## Pagina\'s',
    '',
    ...paginas.map((p) => `- [${p.data.titel}](${site.url}/${p.id}): ${p.data.seoOmschrijving}`),
    '',
    `## Veelgestelde vragen (${site.url}/veelgestelde-vragen)`,
    '',
    ...faq.flatMap((f) => [`### ${f.data.onderwerp}`, '', ...f.data.vragen.flatMap((v) => [`- V: ${v.vraag}`, `  A: ${v.antwoord}`]), '']),
  ].join('\n');

  return new Response(isTestomgeving ? `# TESTOMGEVING – de echte site is https://${PRODUCTIE_HOST}\n\n${body}` : body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
