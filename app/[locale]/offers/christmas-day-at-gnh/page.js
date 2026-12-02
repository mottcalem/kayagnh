import FestiveOfferDetail from '@/components/FestiveOfferDetail';
import { getLocale } from 'next-intl/server';
import { getFestiveOffer } from '@/lib/festive-offers';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const offer = getFestiveOffer('christmas-day-at-gnh', locale);
  return getRouteMetadata({ locale, routeKey: 'event-christmas', title: offer.title, description: offer.metaDescription });
}

export default async function ChristmasDayAtGnhPage() {
  const locale = await getLocale();
  return <FestiveOfferDetail offer={getFestiveOffer('christmas-day-at-gnh', locale)} locale={locale} />;
}
