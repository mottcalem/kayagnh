import { getRouteByPath } from '../lib/route-manifest.js';

const baseUrlIndex = process.argv.indexOf('--base-url');
const cliBaseUrl = baseUrlIndex >= 0 ? process.argv[baseUrlIndex + 1] : undefined;
const baseUrl = (cliBaseUrl || process.env.ROUTE_CHECK_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
if (!sitemapResponse.ok) throw new Error(`Could not load sitemap: ${sitemapResponse.status}`);

const sitemapXml = await sitemapResponse.text();
const pages = [...new Set(
  [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname),
)];
const failures = [];

const readAttribute = (tag, name) => tag.match(new RegExp(`${name}=["']([^"']+)["']`, 'i'))?.[1];

for (const path of pages) {
  const response = await fetch(`${baseUrl}${path}`);
  const html = await response.text();
  const expectedLocale = path.startsWith('/tr/') ? 'tr' : 'en';
  const htmlLang = html.match(/<html[^>]+lang=["']([^"']+)["']/i)?.[1];
  const canonicalTag = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0];
  const canonical = canonicalTag && readAttribute(canonicalTag, 'href');
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0];

  if (!title) failures.push(`${path}: missing title`);
  if (!description || !readAttribute(description, 'content')) failures.push(`${path}: missing meta description`);
  if (!htmlLang || (expectedLocale === 'tr' ? htmlLang !== 'tr' : htmlLang !== 'en-GB')) {
    failures.push(`${path}: unexpected html lang ${htmlLang || '(missing)'}`);
  }
  if (!canonical || new URL(canonical).pathname !== path) {
    failures.push(`${path}: canonical is ${canonical || '(missing)'}`);
  }

  const route = getRouteByPath(path);
  if (!route) continue;

  const alternateTags = [...html.matchAll(/<link[^>]+rel=["']alternate["'][^>]*>/gi)].map((match) => match[0]);
  const alternates = new Map(
    alternateTags.map((tag) => [readAttribute(tag, 'hrefLang')?.toLowerCase(), readAttribute(tag, 'href')]),
  );
  const expected = { en: route.en, tr: route.tr, 'x-default': route.en };
  for (const [language, expectedPath] of Object.entries(expected)) {
    const href = alternates.get(language);
    if (!href || new URL(href).pathname !== expectedPath) {
      failures.push(`${path}: ${language} alternate is ${href || '(missing)'}`);
    }
  }
}

if (failures.length) {
  console.error('SEO validation failures:');
  failures.forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Checked metadata for ${pages.length} canonical pages: title, description, lang, canonical and hreflang passed.`);
