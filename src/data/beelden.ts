/**
 * Vaste plekken voor foto's en illustraties.
 *
 * Een foto plaatsen: zet het bestand in src/assets/beelden/ met de id als naam,
 * bijvoorbeeld src/assets/beelden/over-hero.jpg (jpg, png of webp). De site pakt hem
 * automatisch op, verkleint hem en maakt er een snelle webp van. Geen code nodig.
 *
 * Zolang er geen bestand is, toont de site een vlak in huisstijl. Op de testomgeving
 * staat daar ook bij welke foto er hoort. De Midjourney-prompts staan in docs/beeldprompts.md.
 */
export interface Beeld {
  /** Beschrijving voor blinden en zoekmachines (alt-tekst). Pas aan zodra de echte foto er is. */
  alt: string;
  /** Breedte / hoogte, bijv. '4 / 3'. Moet passen bij de --ar in de prompt. */
  verhouding: string;
  /** Korte omschrijving voor de plaatshouder op de testomgeving. */
  wat: string;
}

export const beelden: Record<string, Beeld> = {
  'over-hero': {
    alt: 'Een collega van 2bSkilled legt op een laptop een e-learning uit aan twee medewerkers in een werkplaats',
    verhouding: '4 / 3',
    wat: 'Foto: uitleg aan medewerkers in de praktijk',
  },
  'over-praktijk': {
    alt: 'Een monteur volgt een korte module op zijn telefoon tijdens de pauze',
    verhouding: '3 / 2',
    wat: 'Foto: leren op de werkvloer, op de telefoon',
  },
  'over-samen': {
    alt: 'Drie mensen werken lachend samen aan een whiteboard met een leerplan',
    verhouding: '3 / 2',
    wat: 'Foto: samenwerken met partners en experts',
  },
  'maatwerk-hero': {
    alt: 'Een e-learningontwikkelaar en een vakexpert bespreken een storyboard aan tafel',
    verhouding: '4 / 3',
    wat: 'Foto: van vakkennis naar e-learning',
  },
  'abonnement-team': {
    alt: 'Medewerkers in een magazijn en op kantoor volgen een training op tablet en laptop',
    verhouding: '3 / 2',
    wat: 'Foto: een heel team dat blijft leren',
  },
  'faq-hulp': {
    alt: 'Een vriendelijke medewerker van 2bSkilled met een kop koffie beantwoordt een vraag aan de telefoon',
    verhouding: '1 / 1',
    wat: 'Foto: persoonlijk contact bij vragen',
  },
};
