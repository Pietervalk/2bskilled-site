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
    icoon: z.enum(['ai', 'schild', 'certificaat', 'klembord', 'vinkje', 'slot', 'mensen', 'groei', 'kruis', 'map']), // zie Icon.astro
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
    // Productpagina (www.2bskilled.nl/trainingen/<bestandsnaam>). De vrije tekst onder de --- is de inleiding.
    voorWie: z.string().optional(),
    leerdoelen: z.array(z.string()).default([]), // "Na deze training kun je ..."
    onderwerpen: z.array(z.string()).default([]), // "Wat komt aan bod"
    werkwijze: z.string().optional(), // "Zo leer je"
    duur: z.string().optional(), // bijv. "Circa 1,5 tot 2 uur"
    toegang: z.string().optional(), // bijv. "3 maanden"
    afronding: z.string().optional(), // certificaat, diploma of bewijs van deelname
    faq: z.array(z.object({ vraag: z.string(), antwoord: z.string() })).default([]),
    // Punten die nog nagekeken moeten worden. Alleen zichtbaar op de testomgeving.
    controleren: z.array(z.string()).default([]),
  }),
});

/**
 * Losse pagina's (Over 2bSkilled, Maatwerk en abonnementen, ...).
 * Bestand: src/content/paginas/<url>.yaml  →  www.2bskilled.nl/<url>
 * Een pagina bestaat uit een kop (hero) en een reeks secties. Tekst mag meerdere alinea's hebben:
 * laat een witregel tussen twee alinea's. Beelden verwijzen naar een id uit src/data/beelden.ts.
 */
const iconen = z.enum(['ai', 'schild', 'certificaat', 'klembord', 'vinkje', 'slot', 'mensen', 'groei', 'kruis', 'map']);
const knop = z.object({ tekst: z.string(), href: z.string(), stijl: z.enum(['pri', 'sec']).default('pri') });
const paginas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/paginas' }),
  schema: z.object({
    titel: z.string(), // naam in menu en kruimelpad
    seoTitel: z.string(),
    seoOmschrijving: z.string().max(160),
    soort: z.enum(['AboutPage', 'WebPage']).default('WebPage'),
    kicker: z.string(),
    kop: z.string(),
    intro: z.string(),
    beeld: z.string().optional(),
    knoppen: z.array(knop).default([]),
    secties: z.array(
      z.object({
        anker: z.string().optional(), // voor links als /pagina#anker
        achtergrond: z.enum(['wit', 'zand', 'mint', 'donker']).default('wit'),
        kicker: z.string().optional(),
        titel: z.string(),
        tekst: z.string().optional(),
        lijst: z.array(z.string()).default([]),
        kaarten: z
          .array(z.object({ icoon: iconen.optional(), titel: z.string(), tekst: z.string(), link: z.string().optional(), linkTekst: z.string().optional() }))
          .default([]),
        stappen: z.array(z.object({ titel: z.string(), tekst: z.string() })).default([]),
        beeld: z.string().optional(),
        beeldLinks: z.boolean().default(false),
        knoppen: z.array(knop).default([]),
      }),
    ),
  }),
});

/**
 * Veelgestelde vragen, per onderwerp. Bestand: src/content/faq/<onderwerp>.yaml
 * Zet `controleren: true` bij een antwoord dat nog nagekeken moet worden:
 * op de testomgeving krijgt het dan een gele markering.
 */
const faq = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/faq' }),
  schema: z.object({
    onderwerp: z.string(),
    volgorde: z.number().default(99),
    vragen: z.array(z.object({ vraag: z.string(), antwoord: z.string(), controleren: z.boolean().default(false) })),
  }),
});

export const collections = { oplossingen, trainingen, paginas, faq };
