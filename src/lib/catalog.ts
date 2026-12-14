import { getCollection } from 'astro:content';
import { site } from '../data/site';

export type OrderLine = { id: string; titel: string; prijs: number; aantal: number; flowsparksCourseId?: string };

/**
 * Bouwt de orderregels op de server, uit de content. Prijzen uit de browser worden nooit vertrouwd.
 */
export async function buildOrder(trainingIds: string[], deelnemers: number) {
  const alle = await getCollection('trainingen', (t) => t.data.actief);
  const lines: OrderLine[] = [];
  for (const id of new Set(trainingIds)) {
    const t = alle.find((x) => x.id === id);
    if (!t) throw new Error(`Onbekende training: ${id}`);
    if (!t.data.prijs) throw new Error(`${t.data.titel} is alleen op aanvraag te bestellen.`);
    lines.push({ id, titel: t.data.titel, prijs: t.data.prijs, aantal: deelnemers, flowsparksCourseId: t.data.flowsparksCourseId });
  }
  const subtotaal = round(lines.reduce((a, l) => a + l.prijs * l.aantal, 0));
  const btw = round(subtotaal * site.btw);
  return { lines, subtotaal, btw, totaal: round(subtotaal + btw) };
}

export async function courseIdsFor(trainingIds: string[]) {
  const alle = await getCollection('trainingen');
  return trainingIds.map((id) => {
    const t = alle.find((x) => x.id === id);
    return { id, titel: t?.data.titel ?? id, courseId: t?.data.flowsparksCourseId };
  });
}

const round = (n: number) => Math.round(n * 100) / 100;
