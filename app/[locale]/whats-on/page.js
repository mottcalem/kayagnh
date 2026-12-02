import Link from 'next/link';
import { getLocale } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import { getWhatsOnEvents, getWhatsOnEventHref } from '@/lib/whats-on';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'whats-on',
    title: isTr ? 'Teklifler ve Etkinlikler' : "What's On",
    description: isTr
      ? 'Kaya GNH’deki Caz Çarşambaları, Cumartesi DJ etkinlikleri, ikindi çayı ve diğer etkinlikleri keşfedin.'
      : 'Discover events at Kaya GNH — Jazz Wednesdays, Saturday DJ Sessions, Afternoon Tea and more.',
  });
}

function EventCard({ event, locale }) {
  const cta = (
    <span className="offer-link">
      {locale === 'tr' ? 'Detaylı Bilgi' : 'Read More'} &rarr;
    </span>
  );

  const body = (
    <>
      <div className="offer-image">
        <span className="offer-image-badge">{locale === 'tr' ? 'Etkinlikler' : 'Events'}</span>
        <img src={event.image} alt={event.imageAlt} loading="lazy" />
      </div>
      <div className="offer-content">
        <h3 className="offer-title">{event.title}</h3>
        <p className="offer-desc">{event.text}</p>
        {cta}
      </div>
    </>
  );

  const href = getWhatsOnEventHref(event, locale);

  if (event.external) {
    return (
      <a className="offer-card whats-on-event-card reveal" href={href}>
        {body}
      </a>
    );
  }

  return (
    <Link className="offer-card whats-on-event-card reveal" href={href}>
      {body}
    </Link>
  );
}

export default async function WhatsOnPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const events = getWhatsOnEvents(locale);
  return (
    <>
      <PageHero
        overlayDark
        image="/img/basic/whats-on-hero.jpg"
        tag={isTr ? 'Etkinlikler' : "What's On"}
        title={isTr ? 'Daha Fazlasını Keşfedin' : 'Discover More'}
        description={isTr ? 'Bölgenin kalbindeki canlı atmosfere katılın' : 'Connect with the heart of the area'}
      />

      <section className="section offers whats-on-listing" aria-label={isTr ? 'Kaya GNH Etkinlikleri' : "What's On at Kaya GNH"}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{isTr ? 'Etkinlikler' : 'Events'}</span>
            <h2 className="section-title">{isTr ? 'Kaya GNH’de Neler Var?' : "What's On at Kaya GNH"}</h2>
            <div className="title-ornament" />
          </div>
          <div className="offers-grid-simple whats-on-events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
