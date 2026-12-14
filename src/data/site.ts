/** Het echte domein. Op elk ander domein (bijv. www.2bskilled.online) draait de site als testomgeving. */
export const PRODUCTIE_HOST = 'www.2bskilled.nl';

/** URL waarop deze build draait (uit SITE_URL), zonder slash aan het eind. */
const siteUrl = String(import.meta.env.SITE ?? `https://${PRODUCTIE_HOST}`).replace(/\/$/, '');
export const isTestomgeving = new URL(siteUrl).hostname !== PRODUCTIE_HOST;

/** Vaste bedrijfsgegevens. Eén plek, zodat header, footer en schema altijd gelijk zijn. */
export const site = {
  naam: '2bSkilled',
  bedrijf: '2bSkilled B.V.',
  url: siteUrl,
  telefoon: '085 – 06 05 541',
  telefoonIntl: '+31850605541',
  email: 'info@2bskilled.nl',
  straat: 'Papland 4D',
  postcode: '4206 CL',
  plaats: 'Gorinchem',
  kvk: '76475344',
  missie: 'We helpen je succesvol te zijn door kennis op een eenvoudige en digitale manier te delen.',
  visie:
    'We geloven dat kennis de sleutel is tot groei en succes. Door leren eenvoudig, toegankelijk en relevant te maken, helpen we organisaties en medewerkers om bij te blijven, nu en in de toekomst.',
  waarden: [
    { letter: 'K', titel: 'Kennis', tekst: 'Praktisch, actueel en direct toepasbaar' },
    { letter: 'S', titel: 'Samenwerken en verbinden', tekst: 'Met jou, je team en onze partners' },
    { letter: 'A', titel: 'Met aandacht', tekst: 'Voor je vraag en voor je mensen' },
    { letter: 'E', titel: 'Eenvoud', tekst: 'Leren zonder gedoe of vakjargon' },
  ],
  btw: 0.21,
  maxDeelnemersOnline: 10, // daarboven: offerte
};

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.bedrijf,
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  foundingDate: '2019-11-19',
  hasCertification: { '@type': 'Certification', name: 'ISO 9001' },
  telephone: site.telefoonIntl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.straat,
    postalCode: site.postcode,
    addressLocality: site.plaats,
    addressCountry: 'NL',
  },
};

export const euro = (n: number) =>
  new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
