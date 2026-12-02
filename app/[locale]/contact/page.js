import { getLocale } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import { CONTACT_DETAILS, SITE } from '@/lib/site';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({
    locale: isTr ? 'tr' : 'en',
    routeKey: 'contact',
    title: isTr ? 'İletişim' : 'Contact',
    description: isTr
      ? "Kaya Great Northern Hotel ile rezervasyon, etkinlik, RAILS Restaurant, GNH Bar ve genel konular için iletişime geçin. King's Cross St Pancras, Londra."
      : "Contact Kaya Great Northern Hotel — reservations, events, RAILS Restaurant, GNH Bar and general enquiries. King's Cross St Pancras, London.",
  });
}

const contactTitlesTr = ['Genel Bilgi', 'Genel Müdür', 'Oda/Grup Rezervasyonları', 'RAILS Restaurant & Little Bar', 'GNH Bar & Terrace', 'Etkinlik Talepleri', 'Satış Talepleri'];

export default async function ContactPage() {
  const isTr = (await getLocale()) === 'tr';
  const details = CONTACT_DETAILS.map((item, index) => ({ ...item, title: isTr ? contactTitlesTr[index] : item.title }));
  const contactGroups = [
    { title: isTr ? 'Konaklama ve Rezervasyonlar' : 'Stay & Reservations', items: details.slice(0, 3) },
    { title: isTr ? 'Yeme İçme ve Etkinlikler' : 'Dining & Events', items: details.slice(3) },
  ];
  return (
    <>
      <PageHero
        image="/img/basic/GNH-AerialView-1.webp"
        tag={isTr ? 'Bize Ulaşın' : 'Get in Touch'}
        title={isTr ? 'Kaya GNH İletişim' : 'Contact Kaya GNH'}
        primaryHref={SITE.phoneHref}
        primaryLabel={isTr ? 'Bizi Arayın' : 'Call Us'}
        secondaryHref={`mailto:${CONTACT_DETAILS[0].email}`}
        secondaryLabel={isTr ? 'E-posta Gönderin' : 'Email Us'}
      />

      <section className="section contact-section" aria-label={isTr ? 'İletişim bilgileri' : 'Contact details'}>
        <div className="container">
          <div className="contact-groups reveal">
            {contactGroups.map((group) => (
              <div className="contact-group" key={group.title}>
                <span className="editorial-eyebrow">{isTr ? 'İletişim' : 'Contact'}</span>
                <h2>{group.title}</h2>
              <ul className="contact-list">
                  {group.items.map((item) => (
                  <li className="contact-item" key={item.title}>
                    <h3 className="contact-item-title">{item.title}</h3>
                    <p className="contact-item-meta">
                      <a href={item.phoneHref}>{item.phone}</a>
                      <span className="contact-item-sep" aria-hidden="true">
                        /
                      </span>
                      <a href={`mailto:${item.email}`}>{item.email}</a>
                    </p>
                  </li>
                ))}
              </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-find-us">
        <div className="container">
          <span className="editorial-eyebrow">King&apos;s Cross, {isTr ? 'Londra' : 'London'}</span>
          <h2 className="editorial-section-title">{isTr ? "King's Cross'ta bizi bulun" : "Find us in King's Cross"}</h2>
          <div className="contact-find-grid reveal">
            <div className="contact-map">
              <iframe
                title={isTr ? 'Kaya Great Northern Hotel konum haritası' : 'Kaya Great Northern Hotel location map'}
                src={SITE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="contact-find-copy">
              <h3>{isTr ? "King's Cross ile St Pancras arasında" : "Between King's Cross and St Pancras"}</h3>
              <p>{SITE.address}</p>
              <p>{isTr ? 'Metro, ulusal tren ve Eurostar bağlantıları kapınızdayken trenden indikten yalnızca birkaç dakika sonra otelimize ulaşabilirsiniz.' : 'Step from train to hotel in minutes, with Underground, national rail and Eurostar connections at the door.'}</p>
              <a href={SITE.mapLink} className="editorial-link" target="_blank" rel="noopener noreferrer">{isTr ? "Google Maps'te Aç" : 'Open in Google Maps'} ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-small-cta faqs-contact-cta">
        <div className="container">
          <p>{isTr ? 'Başka bir konuda yardıma mı ihtiyacınız var?' : 'Need something else?'}</p>
          <a href={`mailto:${SITE.email}`} className="btn btn-primary faqs-contact-btn">
            {isTr ? 'Bize ulaşın' : 'Contact us'} ↗
          </a>
        </div>
      </section>
    </>
  );
}
