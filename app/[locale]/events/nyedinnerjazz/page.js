import FestiveOfferDetail from '@/components/FestiveOfferDetail';
import { getLocale } from 'next-intl/server';
import { getFestiveOffer } from '@/lib/festive-offers';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const offer = getFestiveOffer('nyedinnerjazz', locale);
  return getRouteMetadata({ locale, routeKey: 'event-new-year', title: offer.title, description: offer.metaDescription });
}

export default async function NyeDinnerJazzPage() {
  const locale = await getLocale();
  return <FestiveOfferDetail offer={getFestiveOffer('nyedinnerjazz', locale)} locale={locale} />;
}
