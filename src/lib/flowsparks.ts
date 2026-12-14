import { FLOWSPARKS_API_KEY, FLOWSPARKS_API_URL } from 'astro:env/server';

/**
 * Koppeling met Flowsparks.
 *
 * LET OP: de precieze endpoints, velden en authenticatie van de Flowsparks API zijn nog niet bekend.
 * Alles wat de rest van de site nodig heeft, loopt via de twee functies hieronder:
 *   - ensureUser(): zoek een gebruiker op e-mail, of maak hem aan
 *   - enroll():     schrijf een gebruiker in voor een cursus
 * Pas alleen dit bestand aan zodra de API-documentatie van Flowsparks binnen is.
 * Zolang FLOWSPARKS_API_URL of FLOWSPARKS_API_KEY leeg is, draait de koppeling "droog":
 * er wordt gelogd wat er zou gebeuren, maar er wordt niets aangemaakt.
 */

export type Deelnemer = { email: string; bedrijf: string };
export type EnrollResult = { email: string; courseId: string; ok: boolean; dryRun: boolean; error?: string };

const configured = () => Boolean(FLOWSPARKS_API_URL && FLOWSPARKS_API_KEY);

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(new URL(path, FLOWSPARKS_API_URL), {
    method,
    headers: {
      // TODO: controleer het authenticatieschema in de Flowsparks-documentatie (Bearer, API-key-header, OAuth client credentials ...)
      Authorization: `Bearer ${FLOWSPARKS_API_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Flowsparks ${method} ${path} gaf ${res.status}: ${await res.text()}`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

/** Zoek de gebruiker op e-mail; maak hem aan als hij nog niet bestaat. Geeft het Flowsparks-gebruikers-ID terug. */
export async function ensureUser(d: Deelnemer): Promise<string> {
  if (!configured()) {
    console.info('[flowsparks:dry-run] ensureUser', d.email);
    return `dry-run:${d.email}`;
  }
  // TODO: endpoint en velden aanpassen aan de Flowsparks API.
  const found = await call<{ id: string }[]>('GET', `/users?email=${encodeURIComponent(d.email)}`);
  if (found?.length) return found[0].id;
  const created = await call<{ id: string }>('POST', '/users', {
    email: d.email,
    organisation: d.bedrijf,
    sendInvitation: true, // TODO: bestaat dit? Anders zelf een welkomstmail sturen.
  });
  return created.id;
}

/** Schrijf een gebruiker in voor een cursus. */
export async function enroll(userId: string, courseId: string): Promise<void> {
  if (!configured()) {
    console.info('[flowsparks:dry-run] enroll', userId, courseId);
    return;
  }
  // TODO: endpoint en velden aanpassen aan de Flowsparks API.
  await call('POST', `/courses/${encodeURIComponent(courseId)}/enrollments`, { userId });
}

/** Maakt alle deelnemers aan en schrijft ze in. Gaat door bij een fout, zodat één fout niet de hele order blokkeert. */
export async function enrollAll(deelnemers: Deelnemer[], courseIds: string[]): Promise<EnrollResult[]> {
  const results: EnrollResult[] = [];
  for (const d of deelnemers) {
    let userId: string;
    try {
      userId = await ensureUser(d);
    } catch (e) {
      for (const courseId of courseIds) results.push({ email: d.email, courseId, ok: false, dryRun: !configured(), error: String(e) });
      continue;
    }
    for (const courseId of courseIds) {
      try {
        await enroll(userId, courseId);
        results.push({ email: d.email, courseId, ok: true, dryRun: !configured() });
      } catch (e) {
        results.push({ email: d.email, courseId, ok: false, dryRun: !configured(), error: String(e) });
      }
    }
  }
  return results;
}
