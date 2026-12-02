const baseUrlIndex = process.argv.indexOf('--base-url');
const cliBaseUrl = baseUrlIndex >= 0 ? process.argv[baseUrlIndex + 1] : undefined;
const baseUrl = (cliBaseUrl || process.env.ROUTE_CHECK_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

const response = await fetch(`${baseUrl}/sitemap.xml`, { redirect: 'manual' });
if (!response.ok) {
  throw new Error(`Could not load sitemap: ${response.status} ${response.statusText}`);
}

const xml = await response.text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const localPaths = [...new Set(urls.map((url) => new URL(url).pathname))];

const failures = [];
for (const path of localPaths) {
  const result = await fetch(`${baseUrl}${path}`, { redirect: 'manual' });
  if (result.status !== 200) {
    failures.push({ path, status: result.status });
  }
}

if (failures.length) {
  console.error('Unexpected route responses:');
  failures.forEach(({ path, status }) => console.error(`${status} ${path}`));
  process.exit(1);
}

console.log(`Checked ${localPaths.length} canonical routes: all returned 200.`);
