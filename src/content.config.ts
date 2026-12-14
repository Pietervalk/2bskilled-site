import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Oplossingen: de uitdagingen van de klant. Elke oplossing verwijst naar trainingen.
 * Bestand: src/content/oplossingen/<slug>.md
 */
const oplossingen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/oplossingen' }),
  schema: z.object({
    titel: z.string(), // korte naam, bijv. "AI op de werkvloer"
    trigger: z.string(), // herkenbare situatie, bijv. "Collega's gebruiken AI zonder afspraken"
    doel: z.string(), // het resultaat voor de klant
    samenvatting: z.string(),
    seoTitel: z.string().optional(),
    seoOmschrijving: z.string().max(160),
    icoon: z.enum(['ai', 'schild', 'certificaat', 'klembord', 'vinkje', 'slot', 'mensen', 'groei', 'kruis', 'map']),
    volgorde: z.number().default(99),
    signalen: z.array(z.string()).default([]),
    stappen: z.array(z.object({ titel: z.string(), tekst: z.string() })).default([]),
    faq: z.array(z.object({ vraag: z.string(), antwoord: z.string() })).default([]),
    klantcase: z.object({ titel: z.string(), tekst: z.string() }).optional(),
  }),
});

/**
 * Trainingen: de producten in de webshop.
 * Bestand: src/content/trainingen/<slug>.md
 */
const trainingen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trainingen' }),
  schema: z.object({
    titel: z.string(),
    oplossing: reference('oplossingen'), // hoofdgroep
    // Extra groepen waar de training ook getoond wordt (oplossingspagina's en filter)
    ookBij: z.array(reference('oplossingen')).default([]),
    korteOmschrijving: z.string(),
    seoOmschrijving: z.string().max(160),
    // Prijs per licentie excl. btw in euro's. Leeg = prijs op aanvraag (geen "in winkelwagen").
    prijs: z.number().positive().optional(),
    kenmerken: z.array(z.string()).default([]),
    duurMinuten: z.number().optional(),
    taal: z.array(z.string()).default(['nl']),
    // ID van de cursus in Flowsparks. Nodig om na betaling automatisch in te schrijven.
    flowsparksCourseId: z.string().optional(),
    actief: z.boolean().default(true),
  }),
});

export const collections = { oplossingen, trainingen };
