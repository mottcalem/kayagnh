const baseUrlIndex = process.argv.indexOf('--base-url');
const cliBaseUrl = baseUrlIndex >= 0 ? process.argv[baseUrlIndex + 1] : undefined;
const baseUrl = (cliBaseUrl || process.env.ROUTE_CHECK_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const productionHosts = new Set(['kayagnhlondon.com', 'www.kayagnhlondon.com']);

const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
if (!sitemapResponse.ok) throw new Error(`Could not load sitemap: ${sitemapResponse.status}`);

const sitemapXml = await sitemapResponse.text();
const pages = [...new Set(
  [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname),
)];
const failures = [];

for (const page of pages) {
  const pageResponse = await fetch(`${baseUrl}${page}`);
  const html = await pageResponse.text();
  const hrefs = [...html.matchAll(/href=["']([^"'#]+)["']/gi)].map((match) => match[1]);

  for (const href of new Set(hrefs)) {
    let url;
    try {
      url = new URL(href, `https://kayagnhlondon.com${page}`);
    } catch {
      continue;
    }

    if (!productionHosts.has(url.hostname)) continue;
    if (url.pathname.startsWith('/wp-content/') || /\.[a-z0-9]{2,6}$/i.test(url.pathname)) continue;

    const result = await fetch(`${baseUrl}${url.pathname}${url.search}`, { redirect: 'manual' });
    if (result.status !== 200) {
      failures.push({ page, href, status: result.status, location: result.headers.get('location') });
    }
  }
}

if (failures.length) {
  console.error('Internal links that do not resolve directly to 200:');
  failures.forEach(({ page, href, status, location }) => {
    console.error(`${page} -> ${href}: ${status}${location ? ` (${location})` : ''}`);
  });
  process.exit(1);
}

console.log(`Checked internal links across ${pages.length} canonical pages: all resolved directly to 200.`);
