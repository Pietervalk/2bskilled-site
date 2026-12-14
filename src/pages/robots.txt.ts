import type { APIRoute } from 'astro';
import { isTestomgeving, site } from '../data/site';

const productie = `# Zoekmachines en AI-assistenten zijn welkom.
User-agent: *
Allow: /
Disallow: /api/
Disallow: /afrekenen
Disallow: /bedankt

# AI-crawlers expliciet toestaan (vindbaarheid in ChatGPT, Claude, Perplexity, Gemini)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${site.url}/sitemap-index.xml
`;

// Testomgeving: niets indexeren, zodat de testsite niet concurreert met www.2bskilled.nl.
const test = `# Testomgeving: niet indexeren.
User-agent: *
Disallow: /
`;

export const GET: APIRoute = () =>
  new Response(isTestomgeving ? test : productie, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
