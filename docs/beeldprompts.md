# Beeldprompts voor Midjourney

Alle foto's volgen de beeldstijl uit het Brandbook 2025: **mensen, kennis en een vleugje humor**,
in de kleuren navy (#2c3258), amber (#f9af1f), groen (#7bb773), mint (#daece2) en zand (#f2ede4).

## Zo houd je de stijl gelijk

1. Maak eerst de foto **over-hero**. Kies de beste en kopieer de link van die afbeelding.
2. Zet die link bij alle volgende prompts achter `--sref` (stijlreferentie), bijvoorbeeld
   `--sref https://cdn.midjourney.com/...png`. Dan krijgen alle foto's dezelfde kleur, licht en sfeer.
3. Gebruik steeds dezelfde stijlzin (staat al in elke prompt hieronder).
4. Controleer elke foto op rare handen, tekst of logo's in beeld en onveilige situaties
   (geen helm waar die hoort, kapotte ladder). Voor een veiligheidsbedrijf telt dat extra.

## Foto plaatsen

Sla de gekozen foto op als `src/assets/beelden/<id>.jpg` (bijvoorbeeld `over-hero.jpg`).
De site plaatst, verkleint en optimaliseert hem automatisch. Pas daarna de alt-tekst aan in
`src/data/beelden.ts`, zodat die beschrijft wat er echt op de foto staat.

---

## over-hero — Over ons, bovenaan (4:3)

```
candid editorial photograph, a friendly Dutch trainer in a navy blue sweater shows an e-learning module on a laptop to two workers in high-visibility vests in a bright, tidy workshop, one worker laughs at something on the screen, genuine warm moment, natural daylight from large windows, soft depth of field, warm amber accents, sage green and sand beige tones, navy blue clothing, clean uncluttered background, documentary style, 35mm lens, no text, no logos --ar 4:3 --style raw
```

## over-praktijk — Over ons, "Een kennispartner uit de praktijk" (3:2)

```
candid editorial photograph, a mechanic in navy work overalls sits on a pallet during a coffee break and follows a short training module on his smartphone, slight amused smile, safety helmet resting next to him, warehouse with soft daylight in the background, amber safety details, sage green and sand beige tones, shallow depth of field, documentary style, 35mm lens, no text, no logos --ar 3:2 --style raw
```

## over-samen — Over ons, "Samen bereik je meer" (3:2)

```
candid editorial photograph, three professionals of different ages brainstorm at a whiteboard covered with colorful sticky notes in amber, green and mint, one points at a hexagon-shaped sketch of a learning plan, the others laugh, bright modern office with plants, natural light, navy blue and sand beige clothing, warm and collaborative atmosphere, documentary style, 35mm lens, no readable text, no logos --ar 3:2 --style raw
```

## maatwerk-hero — Maatwerk en abonnementen, bovenaan (4:3)

```
candid editorial photograph, an e-learning designer and an experienced safety expert sit at a wooden table reviewing a storyboard with sketches and a laptop showing a colorful course layout, the expert explains something with his hands, the designer takes notes and smiles, bright creative studio, natural daylight, navy blue, amber and sage green accents on sand beige background, documentary style, 35mm lens, no readable text, no logos --ar 4:3 --style raw
```

## abonnement-team — Maatwerk en abonnementen, "Skill Spark" (3:2)

```
editorial photograph split into a natural scene: in the foreground a warehouse employee in a high-visibility vest uses a tablet, in the background two office colleagues with laptops at a standing desk, all following the same training, relaxed and engaged, modern logistics company with glass wall between warehouse and office, natural daylight, navy blue, amber and sage green accents, sand beige tones, documentary style, 35mm lens, no readable text, no logos --ar 3:2 --style raw
```

## faq-hulp — Veelgestelde vragen, bovenaan (1:1)

```
warm portrait photograph, a friendly Dutch customer support employee in a navy blue cardigan with a headset and a mug of coffee smiles while helping someone on the phone, laptop open, bright cozy office corner with plants, soft natural light, background in mint and sand beige tones with a subtle amber accent, approachable and helpful mood, shallow depth of field, 50mm lens, no text, no logos --ar 1:1 --style raw
```

---

### Liever eigen foto's?

Het brandbook vraagt om echte mensen. Eigen foto's van je team en klanten werken vaak nog beter
dan gegenereerde beelden. Gebruik dan dezelfde bestandsnamen. Let bij herkenbare personen op
toestemming (AVG).
