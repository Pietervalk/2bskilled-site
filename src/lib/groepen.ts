import type { CollectionEntry } from 'astro:content';

/** Alle groepen (oplossingen) van een training: eerst de hoofdgroep, dan de extra groepen. */
export const groepenVan = (t: CollectionEntry<'trainingen'>) => [t.data.oplossing.id, ...t.data.ookBij.map((r) => r.id)];

/** Hoort de training bij deze groep (als hoofdgroep of als extra groep)? */
export const hoortBij = (t: CollectionEntry<'trainingen'>, groepId: string) => groepenVan(t).includes(groepId);
