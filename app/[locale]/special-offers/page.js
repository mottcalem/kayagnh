import PageHero from '@/components/PageHero';
import BookNowButton from '@/components/BookNowButton';
import { getLocale } from 'next-intl/server';
import { getOffers } from '@/lib/offers';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'offers',
    title: isTr ? 'Özel Teklifler' : 'Special Offers',
    description: isTr
      ? 'Kaya Great Northern Hotel özel tekliflerini keşfedin: Kaya Club Rewards ayrıcalıkları ve doğrudan rezervasyonda esnek konaklamalarda %5 indirim.'
      : 'Special offers at Kaya Great Northern Hotel — Kaya Club Rewards and 5% off flexible stays when you book direct.',
  });
}

export default async function SpecialOffersPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const offers = getOffers(locale);
  return (
    <>
      <PageHero
        overlayLight
        image="/img/basic/offers-hero.jpg"
        tag={isTr ? 'Teklifler' : 'Offers'}
        title={isTr ? 'Özel Teklifler' : 'Special Offers'}
        description={isTr ? 'Londra konaklamanızdan daha fazlasını elde edin: üye ayrıcalıkları ve doğrudan rezervasyon avantajları.' : 'More from every London stay — member rewards and direct booking benefits.'}
      />

      <section className="section bar-card-section" aria-label={isTr ? 'Özel Teklifler' : 'Special Offers'}>
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow">{isTr ? 'Özel Teklifler' : 'Special Offers'}</span>
          <div className="bar-card-grid reveal">
            {offers.map((offer) => (
              <article className="bar-card" id={offer.id} key={offer.id}>
                <div className={`bar-card-image${offer.fitContain ? ' bar-card-image--contain' : ''}`}>
                  <img src={offer.image} alt={offer.imageAlt} loading="lazy" />
                </div>
                <div className="bar-card-body">
                  <span className="bar-card-badge">{offer.badge}</span>
                  <h2 className="offer-card-title">{offer.title}</h2>
                  <p className="bar-card-text">{offer.text}</p>
                </div>
                {offer.book ? (
                  <BookNowButton className="btn bar-card-btn">{offer.cta}</BookNowButton>
                ) : (
                  <a className="btn bar-card-btn" href={offer.href} target="_blank" rel="noopener noreferrer">
                    {offer.cta}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
