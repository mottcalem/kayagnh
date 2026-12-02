import { ROUTES } from './route-manifest';

export const SITE_ORIGIN = 'https://kayagnhlondon.com';

const absoluteUrl = (path) => new URL(path, SITE_ORIGIN).toString();

export function getRouteMetadata({ locale, routeKey, ...metadata }) {
  const route = ROUTES.find(({ key }) => key === routeKey);
  if (!route) {
    throw new Error(`Unknown canonical route key: ${routeKey}`);
  }

  return {
    ...metadata,
    alternates: {
      canonical: absoluteUrl(locale === 'tr' ? route.tr : route.en),
      languages: {
        en: absoluteUrl(route.en),
        tr: absoluteUrl(route.tr),
        'x-default': absoluteUrl(route.en),
      },
    },
  };
}

export function getSelfCanonicalMetadata({ path, ...metadata }) {
  return {
    ...metadata,
    alternates: { canonical: absoluteUrl(path) },
  };
}
