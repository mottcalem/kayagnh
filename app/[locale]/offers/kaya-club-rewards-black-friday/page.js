import FestiveOfferDetail from '@/components/FestiveOfferDetail';
import { getLocale } from 'next-intl/server';
import { getFestiveOffer } from '@/lib/festive-offers';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const offer = getFestiveOffer('kaya-club-rewards-black-friday', locale);
  return getRouteMetadata({ locale, routeKey: 'offer-black-friday', title: offer.title, description: offer.metaDescription });
}

export default async function BlackFridayOfferPage() {
  const locale = await getLocale();
  return <FestiveOfferDetail offer={getFestiveOffer('kaya-club-rewards-black-friday', locale)} locale={locale} />;
}
