import createMollieClient from '@mollie/api-client';
import { MOLLIE_API_KEY } from 'astro:env/server';

export function mollie() {
  if (!MOLLIE_API_KEY) throw new Error('MOLLIE_API_KEY ontbreekt: online betalen staat uit.');
  return createMollieClient({ apiKey: MOLLIE_API_KEY });
}

/**
 * Wat we bij een betaling opslaan in Mollie-metadata (max. 1 KB).
 * Zo is er voor de eerste versie geen eigen database nodig.
 */
export type OrderMeta = {
  ref: string; // ordernummer
  b: string; // bedrijf
  k?: string; // KvK
  n: string; // naam besteller
  e: string; // e-mail besteller
  d: string[]; // e-mailadressen deelnemers
  t: string[]; // training-ID's
  done?: boolean; // deelnemers zijn ingeschreven in Flowsparks
};

export const MAX_META_BYTES = 1000;
export const metaSize = (m: OrderMeta) => new TextEncoder().encode(JSON.stringify(m)).length;
