// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { redirects } from './src/data/redirects.mjs';

export default defineConfig({
  site: 'https://www.2bskilled.nl',
  // Pagina's worden vooraf als HTML gebouwd (snel en goed leesbaar voor Google en AI).
  // Alleen de API-routes (checkout, webhook, contact) draaien als serverfunctie.
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !/\/(afrekenen|bedankt)\/?$/.test(page),
    }),
  ],
  redirects,
  env: {
    schema: {
      SITE_URL: envField.string({ context: 'server', access: 'public', default: 'https://www.2bskilled.nl' }),
      MOLLIE_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      FLOWSPARKS_API_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      FLOWSPARKS_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      ORDER_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
