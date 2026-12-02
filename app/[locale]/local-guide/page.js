import LocalGuideOpener from '@/components/LocalGuideOpener';
import LocalGuideCarousel from '@/components/LocalGuideCarousel';
import { getLocale } from 'next-intl/server';
import { getLocalGuideCards } from '@/lib/local-guide';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'local-guide',
    title: isTr ? 'Yerel Rehber' : 'Local Guide',
    description: isTr
      ? 'Kaya Great Northern Hotel’in Londra yerel rehberiyle seçkin deneyimleri, gizli kalmış noktaları ve King’s Cross favorilerini keşfedin.'
      : "London local guide from Kaya Great Northern Hotel — cherry-picked delights, local gems and King's Cross favourites.",
  });
}

export default async function LocalGuidePage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return (
    <>
      <LocalGuideOpener locale={locale} />

      <section
        className="section editorial-discover editorial-discover--dark local-guide-carousel-section"
        aria-label="Journeys worth making"
      >
        <div className="container">
          <h2 className="editorial-section-title local-guide-carousel-title">{isTr ? 'Keşfetmeye değer rotalar' : 'Journeys worth making'}</h2>
          <LocalGuideCarousel cards={getLocalGuideCards(locale)} locale={locale} />
        </div>
      </section>
    </>
  );
}
