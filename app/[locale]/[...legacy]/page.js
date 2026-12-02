import { getLegacyPage } from '@/lib/legacy-pages';
import LegacyVisitorPage from '@/components/LegacyVisitorPage';
import { notFound } from 'next/navigation';
import { getRouteByPath } from '@/lib/route-manifest';
import WhatsOnEventDetail from '@/components/WhatsOnEventDetail';
import { getWhatsOnEvent } from '@/lib/whats-on';

const EVENT_DETAIL_PATHS = new Map([
  ['events/rails-afternoon-tea', 'rails-afternoon-tea'],
  ['events/gnhbar-jazz', 'gnhbar-jazz'],
  ['events/friday-dj-nights', 'friday-dj-nights'],
  ['events/day-use-rates', 'day-use-rates'],
  ['etkinlikler/rails-bes-cayi', 'rails-bes-cayi'],
  ['etkinlikler/gnh-barda-caz-carsambalari', 'gnh-barda-caz-carsambalari'],
  ['etkinlikler/cumartesi-dj-etkinlikleri', 'cumartesi-dj-etkinlikleri'],
  ['etkinlikler/gunduz-kullanim-fiyatlari', 'gunduz-kullanim-fiyatlari'],
]);

export async function generateMetadata({ params }) {
  const { locale, legacy } = await params;
  const page = getLegacyPage(locale, legacy.join('/'));
  if (!page) return {};
  const event = getWhatsOnEvent(EVENT_DETAIL_PATHS.get(legacy.join('/')), locale);
  const visiblePath = locale === 'tr' ? `/tr/${legacy.join('/')}/` : `/${legacy.join('/')}/`;
  const route = getRouteByPath(visiblePath);
  return {
    title: event?.detail?.metaTitle || page.title,
    description: event?.detail?.metaDescription || page.description,
    alternates: route
      ? {
          canonical: locale === 'tr' ? route.tr : route.en,
          languages: { en: route.en, tr: route.tr, 'x-default': route.en },
        }
      : { canonical: visiblePath },
  };
}

export default async function LegacyParityPage({ params }) {
  const { locale, legacy } = await params;
  const page = getLegacyPage(locale, legacy.join('/'));
  if (!page) notFound();
  const event = getWhatsOnEvent(EVENT_DETAIL_PATHS.get(legacy.join('/')), locale);
  if (event?.detail) return <WhatsOnEventDetail event={event} locale={locale} />;

  return <LegacyVisitorPage page={page} locale={locale} />;
}
