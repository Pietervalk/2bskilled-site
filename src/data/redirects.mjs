/**
 * 301-redirects van de oude WordPress-URL's naar de nieuwe structuur.
 * Belangrijk om posities in Google te behouden. Vul aan op basis van de volledige
 * sitemap van de oude site (page-, post-, product- en portfolio-sitemap).
 */
/** @param {string} destination */
const s = (destination) => ({ status: /** @type {301} */ (301), destination });

export const redirects = {
  // Hoofdpagina's
  '/oplossingen': s('/'),
  '/e-learning': s('/trainingen'),
  '/online-bestellen': s('/trainingen'),
  '/over-ons': s('/#waarom'),
  '/klanten': s('/#klantcases'),

  // Producten (WooCommerce) -> trainingen
  '/product/ai-geletterdheid': s('/trainingen/ai-geletterdheid'),
  '/product/ai-prompt-engineering': s('/trainingen/ai-prompt-engineering'),
  '/product/ai-beleid': s('/trainingen/ai-beleid'),
  '/product/ai-mentaal-training-mentale-veiligheid-rie': s('/trainingen/ai-mentale-veiligheid-rie'),
  '/product/mijn-mammoet-methode-gedragsverandering-veilig-werken': s('/trainingen/mijn-mammoet'),
  '/product/e-learning-lock-out-tag-out': s('/trainingen/lock-out-tag-out'),
  '/product/vca-basis-e-learning': s('/trainingen/vca-basis'),
  '/product/vca-vol-e-learning': s('/trainingen/vca-vol'),
  '/product/bhv-herhaling': s('/trainingen/bhv-herhaling'),
  '/product/preventiemedewerker': s('/trainingen/preventiemedewerker'),
  '/product/aan-de-slag-met-de-risico-inventarisatie-evaluatie-rie': s('/trainingen/rie'),
  '/product/iso-9001-iso-14001-normkennis-compleet': s('/trainingen/iso-9001-14001'),
  '/product/avg-gdpr-voor-medewerkers': s('/trainingen/avg-gdpr-voor-medewerkers'),
  '/product/phishing-mail': s('/trainingen/phishing'),
  '/product/e-learning-grensoverschrijdend-gedrag': s('/trainingen/grensoverschrijdend-gedrag'),
  '/product/e-personeelshandboek': s('/trainingen/e-personeelshandboek'),

  // Oude menu- en SEO-landingspagina's -> oplossingen
  '/klanten/ai-geletterdheid-safety': s('/oplossingen/ai-op-de-werkvloer'),
  '/ai-geletterdheid-safety': s('/oplossingen/ai-op-de-werkvloer'),
  '/e-learning/vca': s('/oplossingen/certificering'),
  '/e-learning/vca-basis': s('/trainingen/vca-basis'),
  '/e-learning/vca-vol': s('/trainingen/vca-vol'),
  '/vca-basis-online': s('/trainingen/vca-basis'),
  '/vca-vol-online': s('/trainingen/vca-vol'),
  '/e-learning/bhv': s('/oplossingen/certificering'),
  '/e-learning/preventiemedewerker': s('/trainingen/preventiemedewerker'),
  '/e-learning/personeelshandboek': s('/trainingen/e-personeelshandboek'),
  '/e-learning/gedragsverandering': s('/oplossingen/veiligheidsgedrag'),
  '/e-learning/toolboxen': s('/oplossingen/veiligheidsgedrag'),
  '/e-learning-op-maat': s('/contact'),
  '/e-learning-preventie': s('/oplossingen/rie-en-arbo'),
  '/e-learning-preventie-2': s('/oplossingen/rie-en-arbo'),
  '/elearning-preventie': s('/oplossingen/rie-en-arbo'),
  '/avg-training': s('/trainingen/avg-gdpr-voor-medewerkers'),
  '/online-avg-training': s('/trainingen/avg-gdpr-voor-medewerkers'),
};
