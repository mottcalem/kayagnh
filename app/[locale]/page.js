import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import HomeHero from '@/components/HomeHero';
import HomeRoomsGrid from '@/components/HomeRoomsGrid';
import HomeTestimonials from '@/components/HomeTestimonials';
import KayaClubRibbon from '@/components/KayaClubRibbon';
import BlackFridayPopup from '@/components/BlackFridayPopup';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTurkish = locale === 'tr';

  return getRouteMetadata({
    locale,
    routeKey: 'home',
    title: isTurkish
      ? "Kaya Great Northern Hotel | 1854'ten Beri — King's Cross, Londra"
      : "Kaya Great Northern Hotel | Since 1854 — King's Cross, London",
    description: isTurkish
      ? "King's Cross St Pancras'ta, Eurostar'a kolay erişim sunan seçkin butik otel Kaya Great Northern Hotel. Restoranı ve barıyla 1854'ten beri Londra'nın kalbinde."
      : "Kaya Great Northern Hotel, an exquisite boutique hotel in King's Cross St Pancras, with on-site restaurant and bar close to Eurostar. Since 1854.",
    keywords: isTurkish
      ? ['Kaya Great Northern Hotel', 'Londra butik otel', "King's Cross otel", 'St Pancras yakınında otel', 'Eurostar oteli']
      : [
          'Kaya Great Northern Hotel',
          'Great Northern Hotel London',
          'boutique hotel Kings Cross',
          'hotel near St Pancras',
          'London railway hotel',
        ],
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const tr = locale === 'tr';

  return (
    <>
      <HomeHero />
      <BlackFridayPopup />

      {/* Story */}
      <section className="section story" id="story" aria-label={tr ? 'Hikayemiz' : 'Our Story'}>
        <div className="container">
          <div className="story-section-header">
            {!tr ? <span className="section-tag">Our Story</span> : null}
            <h2 className="section-title">
              {tr ? (
                'Hikayemiz'
              ) : (
                <>
                  The Original
                  <br />
                  Railway Hotel
                </>
              )}
            </h2>
            <div className="title-ornament" />
          </div>
          <div className="story-grid">
            <div className="story-image reveal">
              <img
                src="/img/basic/clock.webp"
                alt=""
                className="story-clock"
                aria-hidden="true"
                style={{ width: '20%', height: 'unset' }}
              />
              <img
                src="/img/basic/GNH-AerialView-1.webp"
                alt={tr ? "Kaya Great Northern Hotel'ın havadan görünümü" : 'Kaya Great Northern Hotel aerial view'}
                loading="lazy"
                width={800}
                height={600}
              />
              <div className="story-image-badge">
                <span className="badge-year">1854</span>
                <span className="badge-text">{tr ? 'Kuruluş' : 'Established'}</span>
              </div>
            </div>
            <div className="story-content reveal">
              {tr ? (
                <>
                  <p className="story-text">
                    1854’ten bu yana yolculuklarınıza eşlik ediyor, Londra’nın kalbinde sizlere unutulmaz anlar yaşatıyoruz.
                  </p>
                  <p className="story-text">
                    Otelimiz, <strong>King’s Cross ve Eurostar bağlantılı</strong> St. Pancras istasyonlarının hemen yanında
                    yer almaktadır. Buradan İngiltere’nin dört bir yanına trenle ulaşabilir, Paris ve Brüksel’e kolayca
                    seyahat edebilirsiniz. Ayrıca altı farklı hattın geçtiği King’s Cross St. Pancras, Londra’nın en büyük
                    metro merkezi olup şehrin her köşesine doğrudan bağlantı sunar.
                  </p>
                  <p className="story-text">
                    Tarihi dokusu ve modern konforu buluşturan <strong>Kaya Great Northern Hotel</strong>, yolculuğunuzun
                    ardından huzurla dinlenebileceğiniz sıcacık bir mola noktasıdır. Londra’yı doyasıya yaşarken kendinizi
                    evinizde hissetmeniz için buradayız.
                  </p>
                </>
              ) : (
                <>
                  <p className="story-text">
                    Welcome to the <strong>original railway hotel</strong>. Since 1854, Kaya Great Northern Hotel has been creating
                    wonderful experiences for discerning travellers. Built as the grandest of a series of hotels supporting the
                    <strong> Great Northern Railway</strong> company&apos;s route to Yorkshire and Lincolnshire, no other was as magnificent.
                  </p>
                  <p className="story-text">
                    Our Italianate brick façade with its characteristically tall rectangular windows and decorative trim
                    stands as a reminder of our <strong>Victorian heritage</strong>. Today, we remain one of the best-connected
                    hotels in the world — sitting between Kings Cross and St Pancras Stations, our doors lead to the North
                    and Scotland, France and Europe, and to the very heart of London.
                  </p>
                </>
              )}
              <blockquote className="story-quote">
                {tr
                  ? '“Klasiğin butik zarafetle buluştuğu; demiryollarının altın çağındaki büyüyü, çekiciliği ve inceliği günümüze taşıyan odalar.”'
                  : '“Where classic meets boutique — rooms that evoke the magic, charm and sophistication of the heyday of the railways, brought right up-to-date.”'}
              </blockquote>
              <Link href="/our-rooms" className="btn btn-secondary">
                {tr ? 'Odalarımızı Keşfedin' : 'Explore Our Rooms'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <KayaClubRibbon />

      {/* Rooms */}
      <section className="section rooms" id="rooms" aria-label={tr ? 'Odalarımız' : 'Our Rooms'}>
        <div className="container">
          <div className="section-header rooms-header reveal">
            <span className="section-tag">{tr ? 'Konaklama' : 'Accommodation'}</span>
            <h2 className="section-title">{tr ? 'Odalarımız' : 'Our Rooms'}</h2>
            <div className="title-ornament" />
            <p className="section-desc">
              {tr
                ? 'Ferahlığı, konforu ve Viktorya mirasımızın karakterini öne çıkaran zarif tasarımlar. Her oda, Londra’nın seyahat tarihindeki altın çağdan bir hikâye anlatıyor.'
                : <>Beautifully designed to emphasise space, comfort, and the character of our Victorian heritage.
                    Each room tells a story of London&apos;s golden age of railways.</>}
            </p>
            <img src="/img/basic/key.webp" alt="" className="rooms-key-figure" aria-hidden="true" />
          </div>

          <HomeRoomsGrid />
        </div>
      </section>

      {/* Parallax divider */}
      <section className="parallax-section" aria-label={tr ? 'RAILS Restaurant tanıtımı' : 'Parallax divider'}>
        <div
          className="parallax-bg"
          style={{ backgroundImage: "url('/img/basic/full-dinner-table.webp')" }}
        />
        <div className="parallax-overlay" />
        <div className="parallax-content reveal">
          <span className="parallax-tag">RAILS Restaurant</span>
          <blockquote className="parallax-quote">
            {tr ? '“Fransız zarafetinden dokunuşlar taşıyan seçkin bir İngiliz ızgara restoranı”' : '“A great British grill restaurant with touches of French flair”'}
          </blockquote>
        </div>
      </section>

      {/* Dining */}
      <section className="section dining" id="dining" aria-label={tr ? 'Yeme İçme Deneyimi' : 'Dining Experience'}>
        <div className="container">
          <div className="dining-grid">
            <div className="dining-content reveal">
              <span className="section-tag">{tr ? 'Yeme & İçme' : 'Dining'}</span>
              <h2 className="section-title">
                RAILS Restaurant
                <br />
                &amp; GNH Bar
              </h2>
              <div className="title-ornament" />
              <p className="dining-text">
                {tr
                  ? 'Restoran ve barlarımız, King’s Cross’un canlı ritmiyle uyum içindedir. Gün boyunca dostlarınızla veya iş arkadaşlarınızla buluşabileceğiniz; kahve, hafif bir öğün ya da zarif bir akşam yemeğinin tadını çıkarabileceğiniz çağdaş bir ortam sunar.'
                  : <>Our restaurants and bars are in tune with the ebb and flow of our location at King&apos;s Cross.
                      Throughout the day we provide a vibrant and contemporary space to meet friends or colleagues,
                      grab a coffee or light meal, or settle in for an exquisite dinner.</>}
              </p>
              <div className="dining-features">
                <div className="dining-feature">
                  <span className="feature-icon">◆</span>
                  <div>
                    <h4>
                      <Link href="/rails-restaurant">RAILS Restaurant</Link>
                    </h4>
                    <p>{tr ? 'Fransız esintili İngiliz ızgarası. Dünyadan 100’ü aşkın şarap.' : 'British grill with French flair. Over 100 global wines.'}</p>
                  </div>
                </div>
                <div className="dining-feature">
                  <span className="feature-icon">◆</span>
                  <div>
                    <h4>
                      <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>
                    </h4>
                    <p>{tr ? 'İmza kokteyller, beş çayı ve açık havada yemek keyfi.' : 'Signature cocktails, afternoon tea, and alfresco dining.'}</p>
                  </div>
                </div>
                <div className="dining-feature">
                  <span className="feature-icon">◆</span>
                  <div>
                    <h4>{tr ? 'Beş Çayı' : 'Afternoon Tea'}</h4>
                    <p>{tr ? 'Bloom Garden Beş Çayı — zarif tabaklarda taptaze lezzetler.' : 'Bloom Garden Afternoon Tea — fresh pastries on pretty plates.'}</p>
                  </div>
                </div>
              </div>
              <Link href="/rails-restaurant" className="btn btn-secondary">
                {tr ? 'Lezzetleri Keşfedin' : 'Discover Dining'}
              </Link>
            </div>
            <div className="dining-image reveal">
              <img
                src="/img/basic/ZDA_6282.webp"
                alt={tr ? 'RAILS Restaurant iç mekânı' : 'RAILS Restaurant interior'}
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="dining-image-secondary">
                <img
                  src="/img/basic/ZDA_6276.webp"
                  alt="GNH Bar"
                  loading="lazy"
                  width={400}
                  height={300}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="section offers" id="offers" aria-label={tr ? 'Teklifler ve Etkinlikler' : 'Offers & Events'}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{tr ? 'Teklifler & Etkinlikler' : 'Offers & Events'}</span>
            <h2 className="section-title">{tr ? 'Yolculuğa Değer Deneyimler' : 'Experiences Worth Travelling For'}</h2>
            <div className="title-ornament" />
          </div>

          <div className="offers-lead">
            <article className="offer-card reveal">
              <div className="offer-image">
                <img
                  src="/img/basic/festive-home-card.jpg"
                  alt={tr ? "Kaya Great Northern Hotel'da yılbaşı sofrası" : 'Festive table setting at Kaya Great Northern Hotel'}
                  loading="lazy"
                  width={1024}
                  height={1024}
                />
              </div>
              <div className="offer-content">
                <span className="offer-category">{tr ? 'Yılbaşı planınız burada başlıyor' : 'Your festive plans start here'}</span>
                <h3 className="offer-title">{tr ? '2026 Yılbaşı Sezonu' : 'Festive Season 2026'}</h3>
                <p className="offer-desc">
                  {tr
                    ? 'Sezonu King’s Cross’un kalbinde kutlayın: RAILS Restaurant ve Little Bar’daki özel menülerin ya da etkinlik alanlarımızda size özel bir kutlamanın keyfini çıkarın.'
                    : <>Celebrate the season in the heart of King’s Cross — festive menus at RAILS Restaurant &amp; Little Bar,
                        or a private celebration in our event spaces.</>}
                </p>
                <Link href="/festive-season-2026" className="offer-link">
                  {tr ? 'Daha Fazlasını Keşfedin →' : 'Discover More →'}
                </Link>
              </div>
            </article>

            <article className="offer-card reveal">
              <div className="offer-image">
                <img
                  src="/img/basic/black-friday-offer.webp"
                  alt={tr ? "Kaya Great Northern Hotel'da Black Friday'e özel %25 indirim" : 'Black Friday 25% off at Kaya Great Northern Hotel'}
                  loading="lazy"
                  width={1254}
                  height={1254}
                />
              </div>
              <div className="offer-content">
                <span className="offer-category">Black Friday</span>
                <h3 className="offer-title">{tr ? 'Black Friday Teklifi: %25 İndirim' : 'Black Friday Offer: Enjoy 25% Off'}</h3>
                <p className="offer-desc">
                  {tr
                    ? 'Kaya Club üyelerine özel: En İyi Mevcut Fiyat üzerinden %25 indirim. 19–30 Kasım 2026 tarihleri arasında rezervasyon yapabilirsiniz.'
                    : 'An exclusive offer for Kaya Club members — 25% off our Best Available Rate, bookable 19–30 November 2026.'}
                </p>
                <Link href="/offers/kaya-club-rewards-black-friday" className="offer-link">
                  {tr ? 'Detayları İnceleyin →' : 'Read More →'}
                </Link>
              </div>
            </article>
          </div>

          <div className="offers-grid">
            <div className="offers-bottom-row">
              <article className="offer-card reveal">
                <div className="offer-image">
                  <div className="offer-image-placeholder">
                    <div className="placeholder-content">
                      <img
                        src="/img/basic/KAYA-CLUB-SAYFASI-LOGO-DEGISIMI.webp"
                        alt="KAYA CLUB"
                        className="placeholder-logo"
                        width={150}
                        height={45}
                      />
                      <span className="placeholder-text">{tr ? 'Ayrıcalıklı Avantajlar' : 'Exclusive Benefits'}</span>
                    </div>
                  </div>
                </div>
                <div className="offer-content">
                  <span className="offer-category">{tr ? 'Üyelik' : 'Membership'}</span>
                  <h3 className="offer-title">{tr ? 'KAYA CLUB Sadakat Programı' : 'KAYA CLUB Loyalty'}</h3>
                  <p className="offer-desc">
                    {tr ? 'Hoş geldiniz bonusu, %5 indirim, %3 MoneyPoints ve öncelikli bilgilendirmeler gibi ayrıcalıklar.' : 'Exclusive benefits: Welcome bonus, 5% discount, 3% MoneyPoints, and priority updates.'}
                  </p>
                  <a
                    href="https://kayahotels.com/en/kaya-club/"
                    className="offer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {tr ? 'Ücretsiz Katılın →' : 'Join Free →'}
                  </a>
                </div>
              </article>

              <article className="offer-card reveal">
                <div className="offer-image">
                  <img
                    src="/img/basic/ZDA_6276.webp"
                    alt="GNH Bar & Terrace"
                    loading="lazy"
                    width={480}
                    height={320}
                  />
                </div>
                <div className="offer-content">
                  <span className="offer-category">{tr ? 'Deneyim' : 'Experience'}</span>
                  <h3 className="offer-title">GNH Bar &amp; Terrace</h3>
                  <p className="offer-desc">{tr ? 'Ustalıkla hazırlanan kokteyller ve seçkin şaraplar eşliğinde zarif atmosferimizin tadını çıkarın.' : 'Relax in our elegant surroundings with crafted cocktails and fine wines.'}</p>
                  <Link href="/gnh-bar" className="offer-link">
                    {tr ? 'Detayları İnceleyin →' : 'Read More →'}
                  </Link>
                </div>
              </article>

              <article className="offer-card bottom-card reveal">
                <div className="offer-image">
                  <img
                    src="/img/basic/Heritage-Room-3.jpg"
                    alt={tr ? 'Heritage Oda deneyimi' : 'Heritage Room Experience'}
                    loading="lazy"
                    width={480}
                    height={320}
                  />
                </div>
                <div className="offer-content">
                  <span className="offer-category">{tr ? 'Konaklama' : 'Stay'}</span>
                  <h3 className="offer-title">
                    Heritage {tr ? 'Oda' : 'Room'}
                    <br />
                    {tr ? 'Şehir Kaçamağı' : 'City Break'}
                  </h3>
                  <p className="offer-desc">{tr ? 'Heritage Odalarımızda Viktorya zarafetini modern konforla birlikte deneyimleyin.' : 'Experience Victorian charm with modern comfort in our Heritage Rooms.'}</p>
                  <Link href="/special-offers" className="offer-link">
                    {tr ? 'Teklifleri İnceleyin →' : 'View Offers →'}
                  </Link>
                </div>
              </article>
            </div>
          </div>

        </div>
      </section>

      <HomeTestimonials />
    </>
  );
}
