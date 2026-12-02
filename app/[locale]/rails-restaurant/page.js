import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { EditorialIntro, SplitFaq } from '@/components/Editorial';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({ locale: isTr ? 'tr' : 'en', routeKey: 'rails-restaurant', title: 'RAILS Restaurant & Little Bar', description: isTr ? "King's Cross İstasyonu ve Eurostar terminaline ev sahipliği yapan St Pancras'ın yanında, Fransız dokunuşlu modern Britanya klasiklerini sunan samimi restoran." : 'RAILS is an intimate restaurant near King’s Cross Station and St Pancras, serving modern British classics with a French accent.' });
}

const spacesEn = [
  {
    badge: 'GNH Bar and Terrace',
    image: '/img/basic/gnh-bar-cocktail.webp',
    imageAlt: 'Signature cocktail at GNH Bar',
    text: 'Our take on the railway bar. Bustling, vibrant and welcoming.',
    href: '/gnh-bar',
  },
  {
    badge: 'RAILS’ Little Bar',
    image: '/img/basic/rails-little-bar-cover.webp',
    imageAlt: 'Champagne coupes at RAILS’ Little Bar',
    text: 'French-inspired digestifs and cocktails, with an extensive wine list in an intimate setting.',
    href: '/rails-little-bar',
  },
];

function getFaqs(isTr) {
  if (!isTr) return [
  {
    q: 'Where is RAILS Restaurant & Little Bar located?',
    a: (
      <p>
        RAILS Restaurant &amp; Little Bar is part of <Link href="/">Kaya Great Northern Hotel</Link>, just moments from King’s Cross and St Pancras.
        <br />
        Guests can also find full location details on the <Link href="/contact">Contact page</Link>.
      </p>
    ),
  },
  {
    q: 'What type of food does RAILS serve?',
    a: (
      <p>
        RAILS serves modern British classics with a French accent in a calm, refined setting near the station.
        <br />
        You can also explore <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>.
      </p>
    ),
  },
  {
    q: 'What kind of atmosphere can I expect at RAILS?',
    a: (
      <p>
        RAILS is designed as an intimate restaurant with warm lighting, art-filled interiors and attentive service, offering a more relaxed dining space above the bustle of King’s Cross.
        <br />
        For more of the hotel experience, visit <Link href="/our-rooms">Our Rooms</Link>.
      </p>
    ),
  },
  {
    q: 'Is RAILS suitable for pre-theatre dinners or business lunches?',
    a: (
      <p>
        Yes. RAILS is well suited to pre-theatre dinners, business lunches and relaxed evening dining near King’s Cross and St Pancras.
        <br />
        You can also see what’s happening at the hotel on the <Link href="/whats-on">What’s On page</Link>.
      </p>
    ),
  },
  {
    q: 'Can I view the menu before visiting RAILS?',
    a: (
      <p>
        Yes. View the current menus at <a href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">railslondon.com</a>, or browse <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> for drinks-led menus.
      </p>
    ),
  },
  {
    q: 'Does RAILS have a bar?',
    a: (
      <p>
        Yes. RAILS includes <Link href="/rails-little-bar">Little Bar</Link>, a snug adjoining space offering
        digestifs, cocktails, champagne and wine.
        <br />
        Guests looking for a more bustling drinks setting can also visit <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>.
      </p>
    ),
  },
  {
    q: 'Is RAILS only for hotel guests?',
    a: (
      <p>
        No. RAILS is a convenient dining option for hotel guests, visitors and those meeting near King’s Cross and St Pancras.
        <br />
        For broader stay information, visit <Link href="/faqs">FAQs</Link> or <Link href="/our-rooms">Our Rooms</Link>.
      </p>
    ),
  },
  ];
  return [
    { q: 'RAILS Restaurant & Little Bar nerede?', a: <p>RAILS Restaurant &amp; Little Bar, <Link href="/">Kaya Great Northern Hotel</Link> bünyesinde; King&apos;s Cross ve Eurostar terminaline ev sahipliği yapan St Pancras International&apos;ın hemen yanındadır.<br />Ayrıntılı konum bilgileri için <Link href="/contact">İletişim sayfasını</Link> ziyaret edebilirsiniz.</p> },
    { q: 'RAILS nasıl yemekler sunuyor?', a: <p>RAILS, istasyonun yakınındaki sakin ve zarif ortamında Fransız dokunuşlu modern Britanya klasiklerini sunar.<br /><Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>&apos;ı da keşfedebilirsiniz.</p> },
    { q: "RAILS'te nasıl bir atmosfer var?", a: <p>Sıcak aydınlatması, sanat eserleriyle bezeli iç mekânı ve özenli servisiyle RAILS; King&apos;s Cross&apos;un hareketliliğinin bir kat üzerinde, sakin ve samimi bir yemek deneyimi sunar.<br />Otel deneyimi hakkında daha fazlası için <Link href="/our-rooms">Odalarımızı</Link> inceleyebilirsiniz.</p> },
    { q: 'RAILS tiyatro öncesi akşam yemekleri veya iş öğle yemekleri için uygun mu?', a: <p>Evet. RAILS; King&apos;s Cross ve St Pancras yakınında tiyatro öncesi akşam yemekleri, iş öğle yemekleri ve rahat akşam buluşmaları için idealdir.<br />Oteldeki güncel etkinlikleri de inceleyebilirsiniz.</p> },
    { q: 'Ziyaretimden önce menüyü görebilir miyim?', a: <p>Evet. Güncel menülere <a href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">railslondon.com</a> adresinden ulaşabilir; içecek ağırlıklı seçenekler için <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>&apos;ı inceleyebilirsiniz.</p> },
    { q: "RAILS'in barı var mı?", a: <p>Evet. RAILS bünyesindeki <Link href="/rails-little-bar">Little Bar</Link>, digestifler, kokteyller, şampanya ve şarap sunan samimi bir alandır.<br />Daha canlı bir atmosfer için <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>&apos;ı tercih edebilirsiniz.</p> },
    { q: 'RAILS yalnızca otel misafirlerine mi açık?', a: <p>Hayır. RAILS; otel misafirlerini, ziyaretçileri ve King&apos;s Cross ile St Pancras çevresinde buluşan herkesi ağırlar.<br />Konaklama hakkında daha fazla bilgi için <Link href="/faqs">SSS</Link> veya <Link href="/our-rooms">Odalarımız</Link> sayfasını ziyaret edebilirsiniz.</p> },
  ];
}

export default async function RailsPage() {
  const isTr = (await getLocale()) === 'tr';
  const spaces = isTr ? [
    { ...spacesEn[0], badge: 'GNH Bar & Terrace', imageAlt: "GNH Bar'ın imza kokteyli", text: 'Klasik demiryolu barına çağdaş yorumumuz: hareketli, canlı ve samimi.' },
    { ...spacesEn[1], imageAlt: "RAILS' Little Bar'da şampanya kadehleri", text: 'Samimi bir ortamda Fransız esintili digestifler, kokteyller ve kapsamlı şarap seçkisi.' },
  ] : spacesEn;
  const faqs = getFaqs(isTr);
  return (
    <>
      <EditorialIntro
        className="editorial-intro--top editorial-intro--cover"
        headingFullWidth
        tag="RAILS Restaurant & Little Bar"
        title="RAILS Restaurant & Little Bar"
        images={[
          {
            src: '/img/basic/rails-gallery-1.jpg',
            alt: 'RAILS dining table beneath pendant lights',
            priority: true,
          },
          {
            src: '/img/basic/rails-gallery-2.jpg',
            alt: 'Signature cocktail served at RAILS',
          },
          {
            src: '/img/basic/rails-gallery-3.jpg',
            alt: 'Cocktail being prepared at the bar',
          },
          {
            src: '/img/basic/rails-gallery-4.jpg',
            alt: 'RAILS Restaurant dining room',
          },
          {
            src: '/img/basic/rails-gallery-5.jpg',
            alt: 'Table setting in RAILS Restaurant',
          },
          {
            src: '/img/basic/rails-gallery-6.jpg',
            alt: 'Guests enjoying afternoon tea at RAILS',
          },
          {
            src: '/img/basic/rails-gallery-7.jpg',
            alt: 'Steak served at RAILS Restaurant',
          },
        ]}
      >
        <p>
          {isTr ? "RAILS, King's Cross İstasyonu ve Eurostar terminaline ev sahipliği yapan St Pancras International'ın hemen yakınında, Fransız dokunuşlu modern Britanya klasiklerini sunan samimi bir restorandır. Tiyatro öncesi akşam yemekleri, iş öğle yemekleri veya sakin akşamlar için ideal; istasyona yalnızca birkaç adım mesafede huzurlu bir yemek ortamıdır." : 'RAILS is an intimate restaurant near King’s Cross Station and St Pancras, serving modern British classics with a French accent. Ideal for pre-theatre dinners, business lunches or relaxed evenings – a calm dining space just moments from the station.'}
        </p>
        <p>
          {isTr ? "King's Cross İstasyonu'nun hareketliliğinin bir kat üzerinde yer alan RAILS; sıcak aydınlatması, sanat eserleriyle bezeli iç mekânı ve özenli servisiyle yolculuğa, Paris'e ve demiryolunun romantizmine zarif bir selam gönderir." : 'One floor above the bustle of King’s Cross Station, RAILS offers a calm setting where warm lighting, art-filled interiors and attentive service set the tone – a nod to travel, Paris and the romance of the railway.'}
        </p>
        <div className="editorial-intro-actions">
          <a className="btn intro-btn-solid" href="https://railslondon.com/reservations/" target="_blank" rel="noopener noreferrer">{isTr ? 'Masa Ayırtın' : 'Book a Table'}</a>
          <a className="btn intro-btn-ghost" href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">{isTr ? 'Menü ve Ayrıntılar' : 'View Menu & More'}</a>
        </div>
      </EditorialIntro>

      <section className="section bar-card-section bar-card-section--dark" aria-label={isTr ? 'Diğer Alanlar' : 'Other Spaces'}>
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow">{isTr ? 'Diğer Alanlar' : 'Other Spaces'}</span>
          <div className="bar-card-grid reveal">
            {spaces.map((space) => (
              <article className="bar-card" key={space.badge}>
                <div className="bar-card-image">
                  <img src={space.image} alt={space.imageAlt} loading="lazy" />
                </div>
                <div className="bar-card-body">
                  <span className="bar-card-badge">{space.badge}</span>
                  <p className="bar-card-text">{space.text}</p>
                </div>
                {space.href ? (
                  <Link className="btn bar-card-btn" href={space.href}>{isTr ? 'Daha Fazla Bilgi' : 'Read More'}</Link>
                ) : (
                  <span className="btn bar-card-btn">{isTr ? 'Daha Fazla Bilgi' : 'Read More'}</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <SplitFaq compact tag={isTr ? 'SSS' : 'FAQs'} title={isTr ? 'Sıkça sorulan sorular' : 'Frequently asked questions'} items={faqs} />
    </>
  );
}
