# 2bskilled.nl – nieuwe website (Astro)

Zakelijke website van 2bSkilled, opgebouwd rond **uitdagingen van de klant** (oplossingen) met daaraan gekoppelde **trainingen**. Losse trainingen zijn direct te bestellen via Mollie; na betaling worden deelnemers automatisch aangemaakt en ingeschreven in **Flowsparks**. Groepen, maatwerk en bestellen op factuur lopen via het contactformulier.

## Snel starten

Vereist: [Node.js 20 of nieuwer](https://nodejs.org) en Git.

```powershell
npm install
copy .env.example .env   # en vul de sleutels in
npm run dev              # http://localhost:4321
```

`npm run build` controleert de types en bouwt de site in `dist/`.

## Structuur

| Map / bestand | Wat |
|---|---|
| `src/content/oplossingen/*.md` | De uitdagingen (trigger → doel → aanpak → FAQ). Bestandsnaam = URL. |
| `src/content/trainingen/*.md` | De trainingen/producten: prijs, kenmerken, `flowsparksCourseId`. |
| `src/content.config.ts` | Welke velden verplicht zijn. Een fout in de content geeft een duidelijke melding bij `npm run dev`. |
| `src/data/site.ts` | Bedrijfsgegevens, missie, visie, merkwaarden, btw, max. deelnemers online. |
| `src/data/redirects.mjs` | 301-redirects van oude WordPress-URL's. |
| `src/pages/` | Pagina's. `api/` bevat de serverfuncties. |
| `src/lib/flowsparks.ts` | **De enige plek** met Flowsparks-specifieke code. |
| `src/lib/mollie.ts`, `src/pages/api/checkout.ts`, `src/pages/api/mollie-webhook.ts` | Betalen en afhandelen. |
| `src/styles/global.css` | Huisstijl volgens Brandbook 2025 (Verdana; #2c3258, #f9af1f, #7bb773, #daece2, #f2ede4). |

## Content aanpassen

Een training toevoegen = een nieuw bestand in `src/content/trainingen/`, bijvoorbeeld `ehbo.md`:

```markdown
---
titel: "EHBO e-learning"
oplossing: certificering          # bestandsnaam van de oplossing
korteOmschrijving: "Eerste hulp bij ongelukken, online voorbereid."
seoOmschrijving: "Online EHBO-training voor medewerkers. Direct bestellen."
prijs: 49                          # excl. btw; weglaten = prijs op aanvraag
kenmerken: [Online, Certificaat]
flowsparksCourseId: "abc123"       # ID van de cursus in Flowsparks
---

Vrije tekst over de training (Markdown).
```

Opslaan, committen, pushen: Vercel zet de nieuwe versie binnen een minuut live.

**Wil het team zonder Git en code kunnen werken?** Voeg dan een CMS toe bovenop deze bestanden. Keystatic of Decap CMS werken met precies deze Markdown-bestanden; Storyblok of Sanity vragen een kleine ombouw van de content-collecties.

## Bestelflow

1. Klant legt trainingen in de winkelwagen (browser), vult op `/afrekenen` bedrijfsgegevens en 1–10 deelnemers in.
2. `POST /api/checkout` berekent het bedrag **op de server** uit de content (prijzen uit de browser worden genegeerd), maakt een Mollie-betaling en stuurt de klant naar Mollie.
3. Mollie roept `POST /api/mollie-webhook` aan. Die haalt de betaling zelf op; is hij `paid`, dan:
   - maakt hij per deelnemer een Flowsparks-gebruiker aan (of vindt hem) en schrijft hem in voor elke training;
   - zet `metadata.done = true` in Mollie, zodat herhaalde meldingen niets dubbel doen;
   - stuurt optioneel een melding naar `ORDER_WEBHOOK_URL` (CRM, boekhouding, Slack ...).
4. De klant komt terug op `/bedankt`.

Ordergegevens staan in de metadata van de Mollie-betaling (max. 1 KB), dus er is nog geen database nodig. Wil je later bestelhistorie, facturen of meer dan 10 deelnemers online, voeg dan een database toe (bijv. Vercel Postgres of Supabase).

### Nog te doen voor Flowsparks

De Flowsparks API-documentatie was nog niet beschikbaar. `src/lib/flowsparks.ts` bevat daarom aannames (gemarkeerd met `TODO`). Vraag bij Flowsparks na:

- basis-URL en authenticatie (API-key, bearer token of OAuth client credentials);
- gebruiker opzoeken op e-mail en aanmaken (welke velden, organisatie/groep);
- inschrijven voor een cursus, en of dat idempotent is (wat gebeurt er bij een dubbele inschrijving?);
- of Flowsparks zelf de uitnodigingsmail stuurt;
- of er webhooks zijn voor "cursus afgerond" (handig voor rapportage).

Zolang `FLOWSPARKS_API_URL`/`FLOWSPARKS_API_KEY` leeg zijn, draait de koppeling **droog**: de webhook logt wat hij zou doen.

Vul daarna per training `flowsparksCourseId` in. Trainingen zonder ID worden wel betaald maar niet automatisch ingeschreven (dat staat in de log en in de `ORDER_WEBHOOK_URL`-melding).

### Lokaal testen met Mollie

Gebruik een `test_` API-sleutel. Mollie kan `localhost` niet bereiken, dus lokaal wordt geen webhook meegestuurd. Om de webhook lokaal te testen: start een tunnel (bijv. `cloudflared tunnel --url http://localhost:4321`) en zet `SITE_URL` op die tunnel-URL.

## Live zetten (Vercel)

1. Zet deze map in een GitHub-repository.
2. Importeer de repository in [Vercel](https://vercel.com/new). Framework wordt automatisch herkend.
3. Zet de variabelen uit `.env.example` onder *Settings → Environment Variables* (Production: `live_` Mollie-sleutel; Preview: `test_`).
4. Koppel het domein `www.2bskilled.nl` en zet `2bskilled.nl` als redirect.
5. Na livegang: sitemap (`/sitemap-index.xml`) indienen in Google Search Console én Bing Webmaster Tools.

## Vindbaarheid

- Alle pagina's zijn vooraf gebouwde HTML: snel en volledig leesbaar voor zoekmachines en AI-crawlers.
- Schema.org: `Organization` en `WebSite` overal; `Service`, `FAQPage` en `BreadcrumbList` op oplossingen; `Course` met `Offer` op trainingen.
- `/llms.txt` wordt automatisch gegenereerd uit de content.
- `robots.txt` staat AI-crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended …) expliciet toe.
- `src/data/redirects.mjs` bevat de belangrijkste oude URL's; vul aan met de volledige oude sitemap vóór livegang.

## Nog open

- [ ] Prijzen invullen (nu alleen AI Prompt Engineering € 75 en Grensoverschrijdend gedrag € 49, overgenomen van de huidige site).
- [ ] `flowsparksCourseId` per training.
- [ ] Teksten van de oplossingen naast "AI op de werkvloer" uitwerken.
- [ ] Privacyverklaring en algemene voorwaarden overnemen.
- [ ] Foto's volgens de beeldstijl (mensen, kennis, humor).
- [ ] Cookiebanner + GA4/GTM met Consent Mode v2 (alleen als er tracking komt).
- [ ] Volledige redirect-lijst, kennisbank/blog migreren, vertalingen (EN/DE/PL/FR/ES) beslissen.
