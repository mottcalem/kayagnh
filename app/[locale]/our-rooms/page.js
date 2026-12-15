import { Link } from '@/i18n/navigation';
import PageHero from '@/components/PageHero';
import BookNowButton from '@/components/BookNowButton';
import EditorialCarousel from '@/components/EditorialCarousel';
import { BookDirectSave, SplitFaq } from '@/components/Editorial';
import { getRoomAmenities, getRooms } from '@/lib/rooms';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const metadata = locale === 'tr'
    ? {
        title: 'Odalarımız',
        description:
          'Kaya Great Northern Hotel’in özenle tasarlanmış Victorian, Edwardian, Heritage ve Couchette odalarını keşfedin; Victorian zarafeti ve çağdaş konfor bir arada.',
      }
    : {
        title: 'Our Rooms',
        description:
          'Explore our beautifully designed rooms and suites at Kaya Great Northern Hotel. Victorian, Edwardian, Heritage and Couchette rooms — Victorian charm, modern comfort.',
      };
  return getRouteMetadata({ locale, routeKey: 'rooms', ...metadata });
}

const roomFaqsEn = [
  {
    q: 'What time is check-in and check-out?',
    a: <p>Check-in is <strong>15:00</strong> and check-out is <strong>11:00</strong>.</p>,
  },
  {
    q: 'What amenities are included in the rooms?',
    a: (
      <p>
        Rooms include essentials like <strong>air-conditioning</strong>, <strong>Wi-Fi</strong>, <strong>USB ports</strong>,{' '}
        <strong>in-room safe</strong>, <strong>flat-screen HDTV</strong>, <strong>coffee facilities</strong>, <strong>bathrobes</strong>, and{' '}
        <strong>in-room dining</strong>.
      </p>
    ),
  },
  {
    q: 'Is breakfast available at Kaya Great Northern Hotel, and where is it served?',
    a: (
      <p>
        Yes — breakfast is available daily in <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link> (1st floor) or via{' '}
        <strong>room service</strong>.
      </p>
    ),
  },
  {
    q: 'Can I store luggage before check-in or after check-out?',
    a: (
      <p>
        Yes — <strong>luggage storage</strong> is available for guests before check-in and after check-out (ideal if you arrive early or have a
        later train).
      </p>
    ),
  },
  {
    q: 'Do you provide cots for children?',
    a: <p>Yes — <strong>cots are available free of charge on request</strong>.</p>,
  },
  {
    q: 'Is Kaya Great Northern Hotel one of the best hotels near King’s Cross Station and St Pancras Station?',
    a: (
      <p>
        Yes — <Link href="/">Kaya Great Northern Hotel</Link> is a convenient base if you’re looking for{' '}
        <strong>hotels near King’s Cross station</strong>, <strong>hotels near St Pancras station</strong>, or{' '}
        <strong>hotels near King’s Cross St Pancras station</strong>.
      </p>
    ),
  },
  {
    q: 'Do rooms at Kaya Great Northern Hotel include free Wi-Fi and air conditioning?',
    a: <p>Yes — rooms include <strong>Wi-Fi</strong> and <strong>air conditioning</strong>, plus key in-room essentials.</p>,
  },
  {
    q: 'Do you have a hotel bar near King’s Cross?',
    a: (
      <p>
        Yes — <Link href="/gnh-bar">GNH Bar</Link> is our on-site <strong>hotel bar in King’s Cross</strong>, ideal for a relaxed drink before
        heading out or winding down after a day in London.
      </p>
    ),
  },
  {
    q: 'Do you have a wedding venue?',
    a: (
      <p>
        Yes — Kaya Great Northern Hotel is a great option if you’re looking for a <strong>London hotel wedding venue</strong>. Visit{' '}
        <Link href="/weddings">Weddings at Kaya GNH</Link> to explore the spaces and enquire.
      </p>
    ),
  },
  {
    q: 'Do you offer a King’s Cross events space for meetings or private hire?',
    a: (
      <p>
        Yes — if you need a <strong>King’s Cross events space</strong>, we host events and private gatherings in the hotel. Start with{' '}
        <Link href="/meetings-and-events">Events at Kaya GNH</Link> to discuss your date and requirements.
      </p>
    ),
  },
];

const roomFaqsTr = [
  {
    q: 'Otele giriş ve otelden çıkış saatleri nedir?',
    a: <p>Otele giriş saati <strong>15.00</strong>, otelden çıkış saati ise <strong>11.00</strong>&apos;dir.</p>,
  },
  {
    q: 'Odalarda hangi olanaklar sunuluyor?',
    a: (
      <p>
        Odalarımızda <strong>klima</strong>, <strong>Wi-Fi</strong>, <strong>USB bağlantı noktaları</strong>,{' '}
        <strong>oda içi kasa</strong>, <strong>düz ekran HDTV</strong>, <strong>kahve hazırlama olanakları</strong>,{' '}
        <strong>bornoz</strong> ve <strong>odada yemek servisi</strong> bulunmaktadır.
      </p>
    ),
  },
  {
    q: 'Kaya Great Northern Hotel’de kahvaltı sunuluyor mu ve nerede servis ediliyor?',
    a: (
      <p>
        Evet. Kahvaltı her gün birinci kattaki <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>&apos;da
        veya <strong>oda servisi</strong> aracılığıyla sunulmaktadır.
      </p>
    ),
  },
  {
    q: 'Otele girişten önce veya otelden çıktıktan sonra bagajımı bırakabilir miyim?',
    a: (
      <p>
        Evet. Erken varan veya treni daha geç hareket eden misafirlerimiz için otele girişten önce ve otelden çıktıktan
        sonra <strong>bagaj muhafaza hizmeti</strong> sunulmaktadır.
      </p>
    ),
  },
  {
    q: 'Çocuklar için bebek yatağı sağlıyor musunuz?',
    a: <p>Evet. <strong>Bebek yatakları talep üzerine ücretsiz</strong> olarak sağlanmaktadır.</p>,
  },
  {
    q: 'Kaya Great Northern Hotel, King’s Cross ve St Pancras istasyonlarına yakın mı?',
    a: (
      <p>
        Evet. <Link href="/">Kaya Great Northern Hotel</Link>, King’s Cross, St Pancras ve King’s Cross St Pancras
        istasyonlarına yakın, son derece elverişli bir konumdadır.
      </p>
    ),
  },
  {
    q: 'Odalarda ücretsiz Wi-Fi ve klima bulunuyor mu?',
    a: <p>Evet. Tüm odalarda <strong>Wi-Fi</strong>, <strong>klima</strong> ve temel oda olanakları bulunmaktadır.</p>,
  },
  {
    q: 'King’s Cross yakınında bir otel barınız var mı?',
    a: (
      <p>
        Evet. Otel bünyesindeki <Link href="/gnh-bar">GNH Bar</Link>, Londra&apos;yı keşfetmeden önce veya günün sonunda
        keyifli bir içecek için rahat bir ortam sunar.
      </p>
    ),
  },
  {
    q: 'Düğün organizasyonlarına ev sahipliği yapıyor musunuz?',
    a: (
      <p>
        Evet. Kaya Great Northern Hotel, Londra&apos;da seçkin bir otel düğünü için ideal bir adrestir. Mekânlarımızı
        incelemek ve bilgi almak için <Link href="/weddings">Kaya GNH&apos;de Düğünler</Link> sayfasını ziyaret edebilirsiniz.
      </p>
    ),
  },
  {
    q: 'Toplantılar veya özel davetler için etkinlik alanı sunuyor musunuz?',
    a: (
      <p>
        Evet. Otelimizde toplantılara ve özel davetlere ev sahipliği yapıyoruz. Tarih ve ihtiyaçlarınızı görüşmek için{' '}
        <Link href="/meetings-and-events">Kaya GNH Etkinlikleri</Link> sayfasını ziyaret edebilirsiniz.
      </p>
    ),
  },
];

const pageCopy = {
  en: {
    heroTag: 'Accommodation',
    heroTitle: 'Our Rooms',
    heroDescription: "Beautifully designed to emphasise space, comfort, and the character of our Victorian heritage. Each room tells a story of London's golden age of railways, reimagined for the modern traveller.",
    bookNow: 'Book Now',
    collection: 'Our Collection',
    introTitle: 'Our Rooms',
    intro: "Individual and bespoke, our boutique hotel rooms are just a minute's walk from King's Cross and St Pancras. Set within our Victorian landmark, each room blends period character with modern amenities for a comfortable stay in the heart of London. Choose from four distinct styles – Couchette, Edwardian, Heritage and Victorian – each designed with its own personality.",
    carouselLabel: 'room collection',
    explore: 'Explore Room',
    amenitiesTag: 'In-Room Amenities',
    amenitiesTitle: 'Inside Your Room',
    amenitiesText: 'Our rooms are carefully designed to make every visit a comfortable, relaxing and rewarding one. Welcoming and cosy, but stylish and contemporary, they are equipped with everything the modern traveller needs. With wonderful options for in-room dining, you may not want to leave.',
    faqTitle: 'Rooms, answered',
    faqDescription: 'Everything you need to choose the room that feels right for your London stay.',
  },
  tr: {
    heroTag: 'Konaklama',
    heroTitle: 'Odalarımız',
    heroDescription: 'Alanı, konforu ve Victorian mirasımızın özgün karakterini öne çıkaran zarif tasarımlar. Her oda, demiryollarının altın çağından bir hikâyeyi günümüz gezginleri için yeniden yorumlar.',
    bookNow: 'Rezervasyon Yapın',
    collection: 'Oda Koleksiyonumuz',
    introTitle: 'Odalarımız',
    intro: 'Birbirinden özgün butik otel odalarımız, King’s Cross ve St Pancras’a yalnızca bir dakikalık yürüme mesafesindedir. Victorian simge yapımızdaki her oda, dönemin karakterini çağdaş olanaklarla buluşturarak Londra’nın kalbinde konforlu bir konaklama sunar. Her biri kendine özgü bir kimliğe sahip Couchette, Edwardian, Heritage ve Victorian olmak üzere dört farklı stil arasından seçim yapabilirsiniz.',
    carouselLabel: 'oda koleksiyonu',
    explore: 'Odayı Keşfedin',
    amenitiesTag: 'Oda Olanakları',
    amenitiesTitle: 'Odanızdaki Konfor',
    amenitiesText: 'Odalarımız, her ziyaretinizi konforlu, dinlendirici ve ayrıcalıklı kılmak üzere özenle tasarlanmıştır. Sıcak ve davetkâr atmosferi çağdaş bir zarafetle buluşturan odalarımız, günümüz gezgininin ihtiyaç duyduğu tüm olanaklarla donatılmıştır. Seçkin odada yemek seçeneklerimiz sayesinde odanızdan ayrılmak istemeyebilirsiniz.',
    faqTitle: 'Odalar Hakkında Merak Edilenler',
    faqDescription: 'Londra konaklamanız için size en uygun odayı seçmenize yardımcı olacak tüm bilgiler.',
  },
};

export default async function OurRoomsPage({ params }) {
  const { locale } = await params;
  const language = locale === 'tr' ? 'tr' : 'en';
  const copy = pageCopy[language];
  const rooms = getRooms(language);
  const roomAmenities = getRoomAmenities(language);
  const roomFaqs = language === 'tr' ? roomFaqsTr : roomFaqsEn;

  return (
    <>
      <PageHero
        image="/img/basic/Victorian-Room-1.webp"
        tag={copy.heroTag}
        title={copy.heroTitle}
        description={copy.heroDescription}
        primaryBook
        primaryLabel={copy.bookNow}
      />

      <section className="section rooms-list-section" id="rooms-list" aria-label={copy.heroTitle}>
        <div className="container">
          <div className="rooms-list-intro reveal" id="ourRoomsHeading" tabIndex={-1}>
            <span className="section-tag">{copy.collection}</span>
            <h2 className="section-title">{copy.introTitle}</h2>
            <div className="title-ornament" />
            <p className="rooms-list-intro-text">
              {copy.intro}
            </p>
          </div>

          <EditorialCarousel label={copy.carouselLabel} className="reveal editorial-carousel--duo">
            {rooms.map((room) => (
              <article className="editorial-carousel-card" id={`${room.slug}-room`} key={room.slug}>
                <div className="editorial-carousel-card-media">
                  <img src={room.cardImage} alt={room.title} loading="lazy" />
                  {room.listBadge ? (
                    <div className={`rooms-list-badge${room.listBadgeGold ? ' rooms-list-badge--gold' : ''}`}>
                      {room.listBadge}
                    </div>
                  ) : null}
                </div>
                <div className="editorial-carousel-card-copy">
                  <span className="rooms-list-category">{room.listCategory}</span>
                  <h3>{room.shortTitle}</h3>
                  <p>{room.cardDesc}</p>
                  <div className="editorial-meta">
                    {room.listMeta.slice(0, 2).map((item) => <span key={item.label}>{item.label}</span>)}
                  </div>
                  <div className="editorial-carousel-card-actions">
                    <Link href={`/rooms/${room.slug}`} className="editorial-link">{copy.explore} <span aria-hidden="true">↗</span></Link>
                    <BookNowButton className="editorial-link editorial-link--solid">{copy.bookNow}</BookNowButton>
                  </div>
                </div>
              </article>
            ))}
          </EditorialCarousel>
        </div>
      </section>

      {language === 'tr' ? (
        <section className="book-direct-editorial">
          <div className="container book-direct-editorial-grid">
            <div className="reveal">
              <span className="editorial-eyebrow">Kaya Club Ayrıcalıkları</span>
              <h2>Doğrudan Rezervasyonla Kazanın</h2>
              <p>En iyi fiyatımızdan ve konaklamanızı daha ayrıcalıklı kılan avantajlardan yararlanmak için resmi web sitemiz üzerinden rezervasyon yapın.</p>
            </div>
            <div className="book-direct-editorial-actions reveal">
              <ul>
                <li>En iyi müsait fiyat</li>
                <li>Üyelere özel %10 indirim</li>
                <li>Esnek iptal olanağı</li>
                <li>Kaya Club ödülleri</li>
              </ul>
              <div>
                <BookNowButton className="btn btn-primary">Doğrudan Rezervasyon</BookNowButton>
                <a className="editorial-link editorial-link--light" href="https://kayahotels.com/tr/kaya-club/" target="_blank" rel="noopener">
                  Kaya Club Ayrıcalıklarını Keşfedin <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : <BookDirectSave />}

      <section className="section amenities-section" aria-label={copy.amenitiesTitle}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{copy.amenitiesTag}</span>
            <h2 className="section-title">{copy.amenitiesTitle}</h2>
            <div className="title-ornament" />
            <p className="rooms-list-intro-text" style={{ maxWidth: 640, margin: '0 auto' }}>
              {copy.amenitiesText}
            </p>
          </div>

          <div className="amenities-grid reveal">
            {roomAmenities.map((amenity) => (
              <div className="amenity-card" style={{ '--amenity-image': `url('${amenity.image}')` }} key={amenity.title}>
                <h4 className="amenity-title">{amenity.title}</h4>
                <p className="amenity-text">{amenity.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SplitFaq
        tag={language === 'tr' ? 'Bilmeniz Gerekenler' : 'Good To Know'}
        title={copy.faqTitle}
        description={copy.faqDescription}
        items={roomFaqs}
      />
    </>
  );
}
