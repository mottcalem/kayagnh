import { getLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';

export default async function BlackFridayOfferPage() {
  const locale = await getLocale();
  redirect(locale === 'tr' ? '/tr/teklifler/' : '/special-offers/');
}
