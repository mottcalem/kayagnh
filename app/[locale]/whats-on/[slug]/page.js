import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import WhatsOnEventDetail from '@/components/WhatsOnEventDetail';
import { getWhatsOnEvent, getWhatsOnDetailSlugs } from '@/lib/whats-on';
import { getRouteMetadata } from '@/lib/seo-metadata';

const ROUTE_KEYS = {
  'jazz-wednesdays': 'event-jazz',
  'gnh-barda-caz-carsambalari': 'event-jazz',
  'rails-afternoon-tea': 'event-afternoon-tea',
  'saturday-dj': 'event-dj',
  'cumartesi-dj-etkinlikleri': 'event-dj',
  'day-use': 'event-day-use',
  'gunduz-kullanim-fiyatlari': 'event-day-use',
};

export function generateStaticParams() {
  return getWhatsOnDetailSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const event = getWhatsOnEvent(slug, locale);

  if (!event?.detail) {
    return { title: "What's On" };
  }

  return getRouteMetadata({
    locale,
    routeKey: ROUTE_KEYS[slug],
    title: event.detail.metaTitle || event.title,
    description: event.detail.metaDescription || event.text,
  });
}

export default async function WhatsOnEventPage({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const event = getWhatsOnEvent(slug, locale);

  if (!event?.detail) {
    notFound();
  }

  return <WhatsOnEventDetail event={event} locale={locale} />;
}
