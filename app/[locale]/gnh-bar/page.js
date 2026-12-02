import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import EditorialCarousel from '@/components/EditorialCarousel';
import GnhBarOpener from '@/components/GnhBarOpener';
import { SplitFaq } from '@/components/Editorial';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({ locale: isTr ? 'tr' : 'en', routeKey: 'gnh-bar', title: 'GNH Bar & Terrace', description: isTr ? "King's Cross ve Eurostar terminalinin yanında klasik demiryolu barının çağdaş yorumu. Kahvaltı, küçük tabaklar, kokteyller, canlı caz ve DJ performansları. Her gün 08.00–23.00." : "GNH Bar & Terrace at King's Cross — a reinvention of the traditional railway bar. Breakfast, small plates, cream tea, cocktails, live jazz and DJ sessions. Open daily 8am–11pm." });
}

const menusEn = [
  {
    badge: 'Food',
    image: '/img/basic/gnh-bar-food.webp',
    imageAlt: 'Cheese board, bread and wine at GNH Bar',
    text: 'Breakfast, small plates, cream tea and hearty British classics.',
    href: 'https://kayagnhlondon.com/wp-content/uploads/2020/06/GNH-Bar-April-2026-Food.pdf',
    cta: 'Food Menu',
  },
  {
    badge: 'Drinks',
    image: '/img/basic/gnh-bar-drinks.webp',
    imageAlt: 'Champagne on ice at GNH Bar',
    text: 'Classic & signature cocktails, beers, wines & spirits.',
    href: 'https://kayagnhlondon.com/wp-content/uploads/2020/06/GNH-Bar-April-2026-Drinks.pdf',
    cta: 'Drinks Menu',
  },
];

const spacesEn = [
  {
    badge: "RAILS' Little Bar",
    image: '/img/basic/rails-little-bar-cover.webp',
    imageAlt: "Champagne coupes at RAILS' Little Bar",
    text: 'French-inspired digestifs and cocktails in an intimate setting above King’s Cross.',
    href: '/rails-little-bar',
  },
  {
    badge: 'RAILS Restaurant',
    image: '/img/basic/ZDA_6282.webp',
    imageAlt: 'RAILS Restaurant dining room',
    imagePosition: '50% 78%',
    text: 'British inspired menu, with a French accent, full of familiarities.',
    href: '/rails-restaurant',
  },
];

function getFaqs(isTr) {
  if (!isTr) return [
  {
    q: 'Where is GNH Bar & Terrace located?',
    a: (
      <p>
        GNH Bar &amp; Terrace is part of <Link href="/">Kaya Great Northern Hotel</Link>, right beside King’s Cross and St Pancras.
        <br />
        Guests can also find full location details on the <Link href="/contact">Contact page</Link>.
      </p>
    ),
  },
  {
    q: 'What are the opening hours at GNH Bar & Terrace?',
    a: (
      <p>
        GNH Bar &amp; Terrace is open daily from 8am to 11pm, with breakfast served from 8am to 11am.
        <br />
        For current happenings at the hotel, you can also visit the <Link href="/whats-on">What’s On page</Link>.
      </p>
    ),
  },
  {
    q: 'What food is served at GNH Bar & Terrace?',
    a: (
      <p>
        The menu includes breakfast, small plates, cream tea and hearty British classics.
        <br />
        For a more restaurant-led dining experience, guests can also explore <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>.
      </p>
    ),
  },
  {
    q: 'What drinks are available at GNH Bar & Terrace?',
    a: (
      <p>
        Guests can enjoy classic and signature cocktails, beers, wines and spirits at GNH Bar &amp; Terrace.
        <br />
        You can also explore the hotel’s wider <Link href="/rails-restaurant">Food &amp; Drink offering</Link>.
      </p>
    ),
  },
  {
    q: 'Does GNH Bar & Terrace have live music or events?',
    a: (
      <p>
        Yes. GNH Bar &amp; Terrace hosts live jazz on Wednesdays and live DJ sessions on Saturdays.
        <br />
        More hotel events can be found on the <Link href="/whats-on">What’s On page</Link>.
      </p>
    ),
  },
  {
    q: 'Is GNH Bar & Terrace only for hotel guests?',
    a: (
      <p>
        No. The bar is a lively meeting point for travellers and locals alike.
        <br />
        Visitors looking for broader stay information can also view <Link href="/our-rooms">Our Rooms</Link> or the hotel’s main <Link href="/faqs">FAQs</Link>.
      </p>
    ),
  },
  ];
  return [
    { q: 'GNH Bar & Terrace nerede?', a: <p>GNH Bar &amp; Terrace, King&apos;s Cross ile Eurostar terminaline ev sahipliği yapan St Pancras International&apos;ın hemen yanındaki <Link href="/">Kaya Great Northern Hotel</Link> bünyesindedir.<br />Ayrıntılı konum bilgileri için <Link href="/contact">İletişim sayfasını</Link> ziyaret edebilirsiniz.</p> },
    { q: "GNH Bar & Terrace'ın çalışma saatleri nedir?", a: <p>GNH Bar &amp; Terrace her gün 08.00–23.00 saatleri arasında açıktır; kahvaltı 08.00–11.00 arasında servis edilir.</p> },
    { q: "GNH Bar & Terrace'ta hangi yemekler sunuluyor?", a: <p>Menümüzde kahvaltı, küçük tabaklar, kremalı çay servisi ve doyurucu Britanya klasikleri yer alır.<br />Daha kapsamlı bir restoran deneyimi için <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>&apos;ı keşfedebilirsiniz.</p> },
    { q: "GNH Bar & Terrace'ta hangi içecekler sunuluyor?", a: <p>Klasik ve imza kokteyllerin yanı sıra bira, şarap ve yüksek alkollü içecek seçeneklerinin keyfini çıkarabilirsiniz.<br />Otelimizin diğer yeme içme seçenekleri için <Link href="/rails-restaurant">RAILS Restaurant</Link>&apos;ı inceleyebilirsiniz.</p> },
    { q: "GNH Bar & Terrace'ta canlı müzik veya etkinlik var mı?", a: <p>Evet. Çarşamba günleri canlı caz, cumartesi günleri ise canlı DJ performansları düzenlenir.</p> },
    { q: 'GNH Bar & Terrace yalnızca otel misafirlerine mi açık?', a: <p>Hayır. Barımız hem yolcular hem de Londralılar için canlı bir buluşma noktasıdır.<br />Konaklama hakkında bilgi almak için <Link href="/our-rooms">Odalarımızı</Link> veya <Link href="/faqs">SSS</Link> sayfasını inceleyebilirsiniz.</p> },
  ];
}

export default async function GnhBarPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const menus = isTr ? [
    { ...menusEn[0], badge: 'Yemek', imageAlt: "GNH Bar'da peynir tabağı, ekmek ve şarap", text: 'Kahvaltı, küçük tabaklar, kremalı çay servisi ve doyurucu Britanya klasikleri.', cta: 'Yemek Menüsü' },
    { ...menusEn[1], badge: 'İçecek', imageAlt: "GNH Bar'da buz üzerinde şampanya", text: 'Klasik ve imza kokteyller, biralar, şaraplar ve yüksek alkollü içecekler.', cta: 'İçecek Menüsü' },
  ] : menusEn;
  const spaces = isTr ? [
    { ...spacesEn[0], imageAlt: "RAILS' Little Bar'da şampanya kadehleri", text: "King's Cross'un üzerinde samimi bir ortamda Fransız esintili digestifler ve kokteyller." },
    { ...spacesEn[1], imageAlt: 'RAILS Restaurant yemek salonu', text: 'Tanıdık lezzetlerle dolu, Fransız dokunuşlu Britanya menüsü.' },
  ] : spacesEn;
  const faqs = getFaqs(isTr);
  return (
    <>
      <GnhBarOpener locale={locale} />

      <section className="section bar-card-section" id="venue-menus" aria-label={isTr ? 'Yeme İçme' : 'Food & Drink'}>
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow">{isTr ? 'Yeme İçme' : 'Food & Drink'}</span>
          <div className="bar-card-grid reveal">
            {menus.map((menu) => (
              <article className="bar-card" key={menu.badge}>
                <div className="bar-card-image">
                  <img src={menu.image} alt={menu.imageAlt} loading="lazy" />
                </div>
                <div className="bar-card-body">
                  <span className="bar-card-badge">{menu.badge}</span>
                  <p className="bar-card-text">{menu.text}</p>
                  <img className="bar-card-logo" src="/img/basic/gnh-bar-logo.webp" alt="GNH Bar, King's Cross" width={160} height={56} loading="lazy" />
                </div>
                <a className="btn bar-card-btn" href={menu.href} target="_blank" rel="noopener noreferrer">
                  {menu.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section editorial-discover editorial-discover--dark" id="venue-whatson">
        <div className="container">
          <span className="editorial-eyebrow">{isTr ? "GNH Bar'da Canlı" : 'Live at GNH Bar'}</span>
          <h2 className="editorial-section-title">{isTr ? "King's Cross'un ritmi" : "A soundtrack for King's Cross"}</h2>
          <EditorialCarousel label={isTr ? 'canlı etkinlikler' : 'live events'}>
            <article className="editorial-carousel-card">
              <img src="/img/basic/jazz-wednesdays.webp" alt="Jodie Shankland singing live at GNH Bar" />
              <div className="editorial-carousel-card-copy"><span className="editorial-eyebrow">{isTr ? 'Çarşamba · 18.00–20.00' : 'Wednesdays · 6–8pm'}</span><h3>{isTr ? 'Caz Çarşambaları' : 'Jazz Wednesdays'}</h3><p>{isTr ? "Her çarşamba 18.00–20.00 saatleri arasında Jodie Shankland'ın canlı caz ve soul performansıyla keyifli bir akşama katılın." : 'Join us every Wednesday from 6–8pm for live jazz, soul and good vibes from the wonderful Jodie Shankland.'}</p></div>
            </article>
            <article className="editorial-carousel-card">
              <img src="/img/basic/saturday-dj.webp" alt="DJ playing a live set at GNH Bar" />
              <div className="editorial-carousel-card-copy"><span className="editorial-eyebrow">{isTr ? 'Cumartesi · 15.00–20.00' : 'Saturdays · 3–8pm'}</span><h3>{isTr ? 'Cumartesi Canlı DJ' : 'Saturday Live DJ'}</h3><p>{isTr ? "Her cumartesi 15.00–20.00 arasında GNH Bar'da funk, caz ve dans müziğine uzanan canlı DJ performanslarının keyfini çıkarın." : 'Live DJ sessions every Saturday in GNH Bar from 3–8pm — a range of genres from funk to jazz to dance!'}</p></div>
            </article>
          </EditorialCarousel>
        </div>
      </section>

      <section className="section bar-card-section" aria-label={isTr ? 'Diğer Alanlar' : 'Other Spaces'}>
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow bar-card-section-eyebrow--large">{isTr ? 'Diğer Alanlar' : 'Other Spaces'}</span>
          <div className="bar-card-grid reveal">
            {spaces.map((space) => (
              <article className="bar-card" key={space.badge}>
                <div className="bar-card-image">
                  <img src={space.image} alt={space.imageAlt} style={space.imagePosition ? { objectPosition: space.imagePosition } : undefined} loading="lazy" />
                </div>
                <div className="bar-card-body">
                  <span className="bar-card-badge">{space.badge}</span>
                  <p className="bar-card-text">{space.text}</p>
                </div>
                <Link className="btn bar-card-btn" href={space.href}>{isTr ? 'Daha Fazla Bilgi' : 'Read More'}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SplitFaq compact tag={isTr ? 'SSS' : 'FAQs'} title={isTr ? 'Sıkça sorulan sorular' : 'Frequently asked questions'} items={faqs} />
    </>
  );
}
