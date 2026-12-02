import { ALL_CANONICAL_ROUTES, ROUTES } from '@/lib/route-manifest';

const BASE_URL = 'https://kayagnhlondon.com';

export default function sitemap() {
  const localized = ROUTES.flatMap((route) =>
    ['en', 'tr'].map((locale) => {
      const path = route[locale];
      return {
        url: `${BASE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: route.key === 'home' ? 'weekly' : 'monthly',
        priority: route.key === 'home' ? 1 : 0.8,
        alternates: {
          languages: {
            en: `${BASE_URL}${route.en}`,
            tr: `${BASE_URL}${route.tr}`,
          },
        },
      };
    }),
  );

  const localizedUrls = new Set(ROUTES.flatMap(({ en, tr }) => [en, tr]));
  const remaining = ALL_CANONICAL_ROUTES.filter((path) => !localizedUrls.has(path)).map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...localized, ...remaining];
}
