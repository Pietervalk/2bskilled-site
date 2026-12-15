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
  '/klanten': s('/#klantcases'),
  '/faq': s('/veelgestelde-vragen'),
  '/maatwerk': s('/maatwerk-en-abonnementen'),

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
  '/product/omgaan_met_agressie': s('/trainingen/omgaan-met-agressie'),
  '/product/normkennis-iso-9001-leer-de-norm-begrijpen-en-toepassen': s('/trainingen/normkennis-iso-9001'),
  '/product/iso-14001-normkennis': s('/trainingen/iso-14001-normkennis'),
  '/product/co2-prestatieladder-leer-de-norm-begrijpen-en-toepassen': s('/trainingen/co2-prestatieladder'),
  '/product/2b_arbokennis': s('/trainingen/arbokennis'),
  '/product/ergonomie': s('/trainingen/ergonomie'),
  '/product/thuiswerken-en-beeldschermwerkplekken': s('/trainingen/thuiswerken-en-beeldschermwerk'),
  '/product/veiligheidsgedrag-effectief-gedrag-aanpassen': s('/trainingen/veiligheidsgedrag-effectief-gedrag-aanpassen'),
  '/product/2b_toolboxen': s('/trainingen/online-toolboxen'),
  '/product/bhv-basis-e-learning': s('/trainingen/bhv-basis'),
  '/product/bhv-herhaling-met-halve-dag-praktijk': s('/trainingen/bhv-herhaling-halve-dag-praktijk'),
  '/product/bhv-met-1-dag-praktijk-experience': s('/trainingen/bhv-1-dag-praktijk'),
  '/product/vca-basis-examen': s('/trainingen/vca-basis-examen'),
  '/product/vca-vol-examen': s('/trainingen/vca-vol-examen'),
  '/product/vca-basis-met-instaptoets': s('/trainingen/vca-basis-met-instaptoets'),
  '/product/vca-vol-met-instaptoets': s('/trainingen/vca-vol-met-instaptoets'),
  '/product/vca-basis-in-het-pools': s('/trainingen/vca-basis-pools'),
  '/product/vca-vol-in-het-pools': s('/trainingen/vca-vol'), // VCA VOL is niet in het Pools beschikbaar
  '/product/e-learning-interventies-hr-professionals-en-casemanagers': s('/trainingen/interventies-hr-en-casemanagers'),
  '/product/2b_conflicten_casem': s('/trainingen/conflicten-casemanagement'),
  '/product/skill-spark-abonnement-onbeperkt-le': s('/maatwerk-en-abonnementen#abonnement'),

  // Oude menu- en SEO-landingspagina's -> oplossingen
  '/klanten/ai-geletterdheid-safety': s('/oplossingen/ai-op-de-werkvloer'),
  '/ai-geletterdheid-safety': s('/oplossingen/ai-op-de-werkvloer'),
  '/e-learning/vca': s('/oplossingen/certificering'),
  '/e-learning/vca-basis': s('/trainingen/vca-basis'),
  '/e-learning/vca-vol': s('/trainingen/vca-vol'),
  '/vca-basis-online': s('/trainingen/vca-basis'),
  '/vca-vol-online': s('/trainingen/vca-vol'),
  '/e-learning/bhv': s('/oplossingen/bhv'),
  '/bhv-cursus-online': s('/oplossingen/bhv'),
  '/e-learning/preventiemedewerker': s('/trainingen/preventiemedewerker'),
  '/e-learning/personeelshandboek': s('/trainingen/e-personeelshandboek'),
  '/e-learning/gedragsverandering': s('/oplossingen/veiligheidsgedrag'),
  '/e-learning/toolboxen': s('/oplossingen/veiligheidsgedrag'),
  '/e-learning-op-maat': s('/maatwerk-en-abonnementen'),
  '/e-learning-preventie': s('/oplossingen/rie-en-arbo'),
  '/e-learning-preventie-2': s('/oplossingen/rie-en-arbo'),
  '/elearning-preventie': s('/oplossingen/rie-en-arbo'),
  '/avg-training': s('/trainingen/avg-gdpr-voor-medewerkers'),
  '/online-avg-training': s('/trainingen/avg-gdpr-voor-medewerkers'),
};
