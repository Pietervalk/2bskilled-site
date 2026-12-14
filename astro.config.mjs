// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { redirects } from './src/data/redirects.mjs';

// Het domein komt uit SITE_URL (Vercel-instelling of .env). Is dat niet het productiedomein,
// dan wordt de site als testomgeving gebouwd: noindex, robots.txt verbiedt alles, testbalk.
// Zonder SITE_URL: lokaal (npm run dev) als testomgeving, anders het productiedomein.
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const isDev = process.argv.includes('dev');
const SITE = (process.env.SITE_URL || env.SITE_URL || (isDev ? 'http://localhost:4321' : 'https://www.2bskilled.nl')).replace(/\/$/, '');

export default defineConfig({
  site: SITE,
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
