import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { GIFT_VOUCHERS_URL } from '@/lib/site';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'festive-2026',
    title: isTr ? '2026 Yılbaşı Sezonu' : 'Festive Season 2026',
    description: isTr
      ? 'Kaya Great Northern Hotel, King’s Cross’ta yılbaşı sezonunu kutlayın: RAILS Restaurant & Little Bar’da özel menüler, Noel, yılbaşı gecesi ve özel etkinlikler.'
      : 'Celebrate the season at Kaya Great Northern Hotel, King’s Cross — festive dining at RAILS Restaurant & Little Bar, Christmas Day, New Year’s Eve and private events.',
  });
}

const brochureLinks = [
  {
    href: '/ChristmasBrochure2026-KayaGNH.pdf',
    label: 'Christmas Brochure',
    external: true,
  },
  {
    href: '/FestiveSeatedAlaCarte2026-Kaya-GNH.pdf',
    label: 'Festive Menu – Groups Over 6',
    external: true,
  },
  {
    href: GIFT_VOUCHERS_URL,
    label: 'Gift Vouchers',
    external: true,
  },
];

const seasonalHighlights = [
  {
    badge: 'Christmas Day Menu',
    image: '/img/basic/festive-christmas-day.jpg',
    imageAlt: 'Festive place setting at RAILS Restaurant',
    text: 'Savour a decadent Christmas Day banquet, set within the luxurious surrounds and enduring allure of RAILS Restaurant.',
    href: '/offers/christmas-day-at-gnh',
    cta: 'Discover More',
  },
  {
    badge: 'New Years Eve Dinner & Jazz',
    image: '/img/basic/nye-dinner-jazz.webp',
    imageAlt: 'New Year’s Eve dining at Kaya Great Northern Hotel',
    text: 'Ring in the New Year with an unforgettable evening of fine dining, sparkling bubbles, and smooth live jazz.',
    href: '/events/nyedinnerjazz',
    cta: 'Discover More',
  },
  {
    badge: 'Gift Vouchers',
    image: '/img/basic/festive-gift-vouchers.jpg',
    imageAlt: 'Dining at Kaya Great Northern Hotel',
    text: 'Choose from our range of gift vouchers and treat your loved ones to a culinary delight!',
    href: GIFT_VOUCHERS_URL,
    cta: 'Discover More',
    external: true,
  },
];

export default async function FestiveSeason2026Page() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const localizedBrochures = brochureLinks.map((item, index) => ({
    ...item,
    label: isTr ? ['Noel Broşürü', '6 Kişiden Fazla Gruplar İçin Özel Menü', 'Hediye Çekleri'][index] : item.label,
  }));
  const localizedHighlights = seasonalHighlights.map((item, index) => ({
    ...item,
    badge: isTr ? ['Noel Günü Menüsü', 'Yılbaşı Gecesi Akşam Yemeği ve Caz', 'Hediye Çekleri'][index] : item.badge,
    text: isTr ? [
      'RAILS Restaurant’ın zarif atmosferinde sunulan seçkin Noel Günü ziyafetinin tadını çıkarın.',
      'Seçkin lezzetler, köpüklü şarap ve canlı caz eşliğinde unutulmaz bir geceyle yeni yılı karşılayın.',
      'Hediye çeklerimiz arasından seçim yaparak sevdiklerinize unutulmaz bir gastronomi deneyimi armağan edin.',
    ][index] : item.text,
    cta: isTr ? 'Detaylı Bilgi' : item.cta,
  }));
  return (
    <>
      <section className="festive-season-opener editorial-intro--top" aria-label="Festive Season 2026">
        <div className="container festive-season-opener-inner">
          <figure className="festive-season-opener-media reveal">
            <img
              src="/img/basic/festive-season-opener.webp"
              alt="Festive table setting at Kaya Great Northern Hotel"
              width={2500}
              height={1669}
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </div>
        <div className="container festive-season-intro-wrap">
          <div className="section-header reveal festive-season-intro">
            <span className="section-tag">King&apos;s Cross</span>
            <h1 className="section-title">{isTr ? 'Yılbaşı planlarınız burada başlıyor' : 'Your festive plans start here'}</h1>
            <div className="title-ornament" />
            <p className="section-desc">
              {isTr ? <>King&apos;s Cross&apos;un kalbindeki Kaya Great Northern Hotel&apos;de yılbaşı sezonunu şıklıkla kutlayın.{' '}
              <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>&apos;ın özel menülerinin tadını çıkarın veya unutulmaz bir kutlama için zarif <Link href="/meetings-and-events">etkinlik alanlarımızdan</Link> birini tercih edin.</> : <>Celebrate the season in style at Kaya Great Northern Hotel, perfectly positioned in the heart of King&apos;s
              Cross — London&apos;s vibrant hub of culture and connection. Indulge in our festive menus at{' '}
              <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>, or host a private celebration in
              one of our elegant <Link href="/meetings-and-events">event spaces</Link> for a truly memorable occasion.</>}
            </p>
            <p className="festive-season-closed-notice">
              {isTr
                ? 'Rezervasyonlarımız sona ermiştir. İlginiz için teşekkür ederiz.'
                : 'Reservations are now closed. Thank you for your interest and kind attention.'}
            </p>
            <div className="editorial-intro-actions festive-season-brochures">
              {localizedBrochures.map((item) => (
                <a
                  key={item.label}
                  className="btn btn-secondary"
                  href={item.href}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bar-card-section bar-card-section--dark" aria-label="Christmas Day and New Years Eve">
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow">{isTr ? 'Noel Günü ve Yılbaşı Gecesi' : 'Christmas Day & New Years Eve'}</span>
          <div className="bar-card-grid reveal">
            {localizedHighlights.map((item) => (
              <article className="bar-card" key={item.badge}>
                <div className="bar-card-image">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>
                <div className="bar-card-body">
                  <span className="bar-card-badge">{item.badge}</span>
                  <p className="bar-card-text">{item.text}</p>
                </div>
                {item.external ? (
                  <a
                    className="btn bar-card-btn"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.cta}
                  </a>
                ) : (
                  <Link className="btn bar-card-btn" href={item.href}>
                    {item.cta}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section festive-season-contact" aria-label="Festive enquiries">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{isTr ? 'İletişim' : 'Connect'}</span>
            <h2 className="section-title">{isTr ? 'Kaya GNH ile İletişime Geçin' : 'Connect with Kaya GNH'}</h2>
            <div className="title-ornament" />
            <p className="section-desc">
              {isTr ? 'Yılbaşı rezervasyonları ve özel kutlamalarınız için ekibimiz size memnuniyetle yardımcı olacaktır.' : 'For festive bookings and private celebrations, our team will be happy to help.'}
            </p>
            <div className="editorial-intro-actions festive-season-actions--centered">
              <Link className="btn btn-primary" href="/contact">
                {isTr ? 'Bize Ulaşın' : 'Get in touch'}
              </Link>
              <a
                className="btn btn-secondary"
                href="https://railslondon.com/reservations/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {isTr ? 'RAILS’te Masa Ayırtın' : 'Book a table at RAILS'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
