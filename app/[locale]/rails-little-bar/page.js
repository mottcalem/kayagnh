import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { EditorialIntro, SplitFaq } from '@/components/Editorial';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({ locale: isTr ? 'tr' : 'en', routeKey: 'little-bar', title: "RAILS' Little Bar", description: isTr ? "Kaya Great Northern Hotel'deki RAILS' Little Bar; King's Cross ve Eurostar'a birkaç adım mesafede Fransız esintili digestifler, kokteyller ve kapsamlı şarap seçkisi sunar." : "RAILS' Little Bar at Kaya Great Northern Hotel — French-inspired digestifs and cocktails, an extensive wine list and intimate service beside King's Cross." });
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
    badge: 'RAILS Restaurant',
    image: '/img/basic/rails-interior-1.jpg',
    imageAlt: 'RAILS Restaurant dining room',
    text: 'Modern British classics with a French accent, moments from King’s Cross Station.',
    href: '/rails-restaurant',
  },
];

function getFaqs(isTr) {
  if (!isTr) return [
  {
    q: "Where is RAILS' Little Bar?",
    a: (
      <p>
        RAILS&apos; Little Bar sits within <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link> at{' '}
        <Link href="/">Kaya Great Northern Hotel</Link>, one floor above King&apos;s Cross Station.
        <br />
        Full directions are on the <Link href="/contact">Contact page</Link>.
      </p>
    ),
  },
  {
    q: "What is served at RAILS' Little Bar?",
    a: (
      <p>
        The bar focuses on French-inspired digestifs and cocktails, with an extensive French and global wine list,
        including English sparkling wine.
        <br />
        For full dining, visit <Link href="/rails-restaurant">RAILS Restaurant</Link> or{' '}
        <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>.
      </p>
    ),
  },
  {
    q: 'Can I view the drinks menu before visiting?',
    a: (
      <p>
        Yes. Menus and reservations are available at{' '}
        <a href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">
          railslondon.com
        </a>
        .
      </p>
    ),
  },
  {
    q: "Is RAILS' Little Bar only for hotel guests?",
    a: (
      <p>
        No. The bar welcomes hotel guests, travellers and locals meeting near King&apos;s Cross and St Pancras.
        <br />
        See <Link href="/faqs">FAQs</Link> for wider stay information.
      </p>
    ),
  },
  ];
  return [
    { q: "RAILS' Little Bar nerede?", a: <p>RAILS&apos; Little Bar, <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link> içinde, <Link href="/">Kaya Great Northern Hotel</Link>&apos;in King&apos;s Cross İstasyonu&apos;nun bir kat üzerindeki bölümünde yer alır.<br />Ayrıntılı yol tarifi için <Link href="/contact">İletişim sayfasını</Link> ziyaret edebilirsiniz.</p> },
    { q: "RAILS' Little Bar'da neler sunuluyor?", a: <p>Barımız; Fransız esintili digestif ve kokteyllerin yanı sıra İngiliz köpüklü şarapları dâhil kapsamlı bir Fransız ve dünya şarapları seçkisine odaklanır.<br />Yemek için <Link href="/rails-restaurant">RAILS Restaurant</Link>&apos;ı, alternatif içecekler için <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>&apos;ı ziyaret edebilirsiniz.</p> },
    { q: 'Ziyaretimden önce içecek menüsünü görebilir miyim?', a: <p>Evet. Menülere ve rezervasyon seçeneklerine <a href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">railslondon.com</a> adresinden ulaşabilirsiniz.</p> },
    { q: "RAILS' Little Bar yalnızca otel misafirlerine mi açık?", a: <p>Hayır. Barımız; otel misafirlerini, yolcuları ve King&apos;s Cross ile St Pancras çevresinde buluşan Londralıları ağırlar.<br />Konaklama hakkında daha fazla bilgi için <Link href="/faqs">SSS</Link> sayfasını inceleyebilirsiniz.</p> },
  ];
}

export default async function RailsLittleBarPage() {
  const isTr = (await getLocale()) === 'tr';
  const spaces = isTr ? [
    { ...spacesEn[0], badge: 'GNH Bar & Terrace', imageAlt: "GNH Bar'ın imza kokteyli", text: 'Klasik demiryolu barına çağdaş yorumumuz: hareketli, canlı ve samimi.' },
    { ...spacesEn[1], imageAlt: 'RAILS Restaurant yemek salonu', text: "King's Cross İstasyonu'na birkaç adım mesafede Fransız dokunuşlu modern Britanya klasikleri." },
  ] : spacesEn;
  const faqs = getFaqs(isTr);
  return (
    <>
      <EditorialIntro
        className="editorial-intro--top editorial-intro--cover"
        headingFullWidth
        headingLevel="h1"
        tag={isTr ? 'Yeme İçme' : 'Food & Drink'}
        title="RAILS' Little Bar"
        image="/img/basic/rails-little-bar-interior.webp"
        imageAlt="Velvet seating and art at RAILS' Little Bar"
      >
        <p>
          {isTr ? 'Fransız esintili digestif ve kokteyllerde uzmanlaşan yaratıcı menümüz, İngiliz köpüklü şaraplarıyla tamamlanan kapsamlı bir Fransız ve dünya şarapları seçkisi sunar. Samimi atmosfer ve kişiselleştirilmiş servis eşliğinde bir keşif yolculuğuna davetlisiniz.' : 'A creative menu specialising in French-inspired digestifs and cocktails. It includes an extensive French and global wine selection, complete with English sparkling wine. This is a journey of discovery in intimate settings and personal service.'}
        </p>
        <div className="editorial-intro-actions">
          <a
            className="btn intro-btn-solid"
            href="https://railslondon.com/reservations/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isTr ? 'Masa Ayırtın' : 'Book a Table'}
          </a>
          <a className="btn intro-btn-ghost" href="https://railslondon.com/" target="_blank" rel="noopener noreferrer">
            {isTr ? 'Menü ve Ayrıntılar' : 'View Menu & More'}
          </a>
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
                <Link className="btn bar-card-btn" href={space.href}>
                  {isTr ? 'Daha Fazla Bilgi' : 'Read More'}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SplitFaq compact tag={isTr ? 'SSS' : 'FAQs'} title={isTr ? 'Sıkça sorulan sorular' : 'Frequently asked questions'} items={faqs} />
    </>
  );
}
