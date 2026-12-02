import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import EnquirySection from '@/components/EnquirySection';
import { EditorialFeature, EditorialIntro, SplitFaq } from '@/components/Editorial';
import { getRouteMetadata } from '@/lib/seo-metadata';

const ENQUIRY_URL = '#enquiry';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({ locale: isTr ? 'tr' : 'en', routeKey: 'weddings', title: isTr ? 'Düğünler' : 'Weddings', description: isTr ? "King's Cross'taki Kaya Great Northern Hotel'de nikâh törenleri, resepsiyonlar, düğün menüleri ve zarif etkinlik alanları." : "Wedding venue in King's Cross at Kaya Great Northern Hotel — civil ceremonies, receptions, wedding menus and elegant event spaces." });
}

const featuresEn = [
  { title: 'Ceremonies', text: 'Kaya Great Northern is fully licensed by Camden Council to host civil wedding ceremonies.', image: '/img/basic/weddings-ceremonies.webp', imageAlt: 'Wedding place setting with a personalised menu card' },
  { title: 'Event Spaces', text: 'Choose from three beautifully designed event spaces to celebrate your special day.', image: '/img/basic/weddings-spaces.webp', imageAlt: 'The Carriage dressed for a wedding dinner' },
  { title: 'Wedding Menus', text: 'Our menus are thoughtfully designed to elevate your celebration with exceptional flavours and seasonal ingredients.', image: '/img/basic/weddings-menus.webp', imageAlt: 'Canapés served beside a bridal bouquet' },
  { title: 'A Final Flourish', text: 'From stunning bouquets to curated cakes — we’ve got the finishing touches to make your day truly unforgettable.', image: '/img/basic/weddings-flourish.webp', imageAlt: 'Gold wedding bands on marble' },
];

function getFaqs(isTr) {
  if (!isTr) return [
  {
    q: 'Is this a London hotel wedding venue licensed for civil ceremonies?',
    a: <p>Yes. Kaya Great Northern Hotel is fully licensed by <strong>Camden Council</strong> to host civil wedding ceremonies.</p>,
  },
  {
    q: 'Where is this Kings Cross wedding venue located?',
    a: (
      <p>
        Kaya Great Northern Hotel is located at <strong>King’s Cross St Pancras Station, Pancras Road, London, N1C 4TB</strong>. Just by the
        station.
      </p>
    ),
  },
  {
    q: 'What wedding spaces are available at this London hotel wedding venue?',
    a: (
      <>
        <p>
          You can choose from <strong>The Carriage</strong>, <strong>The Lounge</strong>, <strong>The Mezzanine</strong>, and{' '}
          <strong>RAILS Restaurant</strong> for celebrations and dining.
        </p>
        <p>
          Related: <Link href="/rails-restaurant">RAILS Restaurant</Link> | <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> |{' '}
          <Link href="/meetings-and-events">Event Spaces</Link>
        </p>
      </>
    ),
  },
  {
    q: 'What are the guest capacities for this Kings Cross wedding venue?',
    a: (
      <>
        <p>Capacity depends on the space:</p>
        <ul>
          <li><strong>The Carriage:</strong> <strong>16 seated / 30 standing</strong></li>
          <li><strong>The Lounge:</strong> <strong>up to 20 guests per lounge</strong>, or <strong>up to 60</strong> when combined</li>
          <li><strong>RAILS Restaurant:</strong> <strong>up to 90 guests</strong> (banquet style)</li>
        </ul>
      </>
    ),
  },
  {
    q: 'Do you offer wedding menus and packages?',
    a: (
      <>
        <p>
          Yes. Packages include <strong>amuse bouche + 3/4/5 courses</strong>, <strong>a glass of prosecco for the toast</strong>,{' '}
          <strong>bottled water</strong>, and <strong>coffee/tea with petit fours</strong>, plus a <strong>complimentary menu tasting for the couple</strong>.
          Prices from <strong>per person</strong> depending on the courses chosen.
        </p>
        <p>
          Dining: <Link href="/rails-restaurant">RAILS Restaurant</Link>
        </p>
      </>
    ),
  },
  {
    q: 'Can we host a drinks reception at the hotel?',
    a: (
      <>
        <p>
          Yes. The <strong>Lounge</strong> works well for a <strong>cocktail party or drinks reception</strong>, and the <strong>Mezzanine</strong> suits
          an <strong>intimate drinks party</strong> and sits partly open to the double-height space of <strong>GNH Bar &amp; Terrace</strong> below.
        </p>
        <p>
          Drinks: <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>
        </p>
      </>
    ),
  },
  {
    q: 'Can you help with decorations, cakes and flowers?',
    a: (
      <p>
        Yes. Options include <strong>balloon decoration packages</strong>, <strong>cakes</strong> (for 6–8 guests or 10 guests, with personalised
        message available), and <strong>flowers</strong> via Roseur (Coal Drop’s Yard), including items such as vase
        arrangements, centrepieces, bouquets and installations.
      </p>
    ),
  },
  {
    q: 'What are the deposit and cancellation terms?',
    a: (
      <>
        <p>
          A <strong>25% deposit</strong> is required to secure your date/venue, with the <strong>remaining balance due 30 days</strong> before the event.
          If you cancel:
        </p>
        <ul>
          <li><strong>90+ days:</strong> full refund of deposit</li>
          <li><strong>60–89 days:</strong> 50% of deposit is retained</li>
          <li><strong>Under 60 days:</strong> full deposit is retained</li>
        </ul>
      </>
    ),
  },
  {
    q: 'Does this London wedding venue have rooms, a bar and a restaurant - and is it by the Kings Cross station?',
    a: (
      <>
        <p>
          Yes. The hotel’s address is <strong>King’s Cross St Pancras Station</strong> (Pancras Road, London), making it a practical choice for guests
          travelling by train. You can also keep everything in one place with <strong>on-site rooms</strong>, <strong>GNH Bar &amp; Terrace</strong> for
          drinks, and <strong>RAILS Restaurant</strong> for dining.
        </p>
        <p>
          Links: <Link href="/our-rooms">Hotel Rooms</Link> | <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> |{' '}
          <Link href="/rails-restaurant">RAILS Restaurant</Link>
        </p>
      </>
    ),
  },
  ];
  return [
    { q: 'Londra oteliniz resmî nikâh törenleri için lisanslı mı?', a: <p>Evet. Kaya Great Northern Hotel, resmî nikâh törenlerine ev sahipliği yapmak üzere <strong>Camden Belediyesi</strong> tarafından tam lisanslıdır.</p> },
    { q: "King's Cross'taki düğün mekânınız nerede?", a: <p>Kaya Great Northern Hotel, <strong>King&apos;s Cross St Pancras Station, Pancras Road, London, N1C 4TB</strong> adresinde; King&apos;s Cross ve Eurostar terminalinin hemen yanındadır.</p> },
    { q: 'Düğünler için hangi alanlar sunuluyor?', a: <><p>Kutlama ve yemekleriniz için <strong>The Carriage</strong>, <strong>The Lounge</strong>, <strong>The Mezzanine</strong> ve <strong>RAILS Restaurant</strong> arasından seçim yapabilirsiniz.</p><p>İlgili sayfalar: <Link href="/rails-restaurant">RAILS Restaurant</Link> | <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> | <Link href="/meetings-and-events">Etkinlik Alanları</Link></p></> },
    { q: 'Düğün alanlarının konuk kapasiteleri nedir?', a: <><p>Kapasite alana göre değişir:</p><ul><li><strong>The Carriage:</strong> <strong>16 oturma / 30 ayakta</strong></li><li><strong>The Lounge:</strong> her lounge için <strong>20 kişiye kadar</strong>, birlikte <strong>60 kişiye kadar</strong></li><li><strong>RAILS Restaurant:</strong> ziyafet düzeninde <strong>90 kişiye kadar</strong></li></ul></> },
    { q: 'Düğün menüleri ve paketleri sunuyor musunuz?', a: <><p>Evet. Paketler; <strong>amuse-bouche ile 3/4/5 çeşit yemek</strong>, <strong>kadeh kaldırmak için bir kadeh prosecco</strong>, <strong>şişe su</strong>, <strong>petit four eşliğinde kahve/çay</strong> ve çift için <strong>ücretsiz menü tadımı</strong> içerir. Fiyatlar seçilen yemek sayısına göre kişi başı belirlenir.</p><p>Yemek: <Link href="/rails-restaurant">RAILS Restaurant</Link></p></> },
    { q: 'Otelde içecek resepsiyonu düzenleyebilir miyiz?', a: <><p>Evet. <strong>The Lounge</strong>, kokteyl veya içecek resepsiyonları için; altındaki <strong>GNH Bar &amp; Terrace</strong>&apos;ın çift kat yüksekliğindeki alanına kısmen açılan <strong>The Mezzanine</strong> ise samimi içecek davetleri için uygundur.</p><p>İçecekler: <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link></p></> },
    { q: 'Süslemeler, pasta ve çiçekler konusunda yardımcı oluyor musunuz?', a: <p>Evet. Balon süsleme paketleri, kişiselleştirilmiş mesaj seçeneğiyle 6–8 veya 10 kişilik pastalar ve Roseur (Coal Drops Yard) aracılığıyla vazo düzenlemeleri, masa çiçekleri, buketler ve enstalasyonlar sunulabilir.</p> },
    { q: 'Depozito ve iptal koşulları nelerdir?', a: <><p>Tarihinizi ve mekânınızı kesinleştirmek için <strong>%25 depozito</strong> gerekir; kalan tutar etkinlikten <strong>30 gün önce</strong> ödenmelidir. İptal hâlinde:</p><ul><li><strong>90 gün veya daha önce:</strong> depozitonun tamamı iade edilir</li><li><strong>60–89 gün:</strong> depozitonun %50&apos;si kesilir</li><li><strong>60 günden az:</strong> depozitonun tamamı kesilir</li></ul></> },
    { q: 'Otelinizde oda, bar ve restoran var mı; istasyonun yanında mı?', a: <><p>Evet. Otelimiz Pancras Road üzerindeki <strong>King&apos;s Cross St Pancras Station</strong> adresinde, ulusal trenler ve Eurostar ile gelecek konuklar için son derece elverişli bir konumdadır. <strong>Otel odaları</strong>, içecekler için <strong>GNH Bar &amp; Terrace</strong> ve yemekler için <strong>RAILS Restaurant</strong> ile tüm programı tek çatı altında gerçekleştirebilirsiniz.</p><p><Link href="/our-rooms">Otel Odaları</Link> | <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> | <Link href="/rails-restaurant">RAILS Restaurant</Link></p></> },
  ];
}

export default async function WeddingsPage() {
  const isTr = (await getLocale()) === 'tr';
  const features = isTr ? [
    { ...featuresEn[0], title: 'Törenler', text: 'Kaya Great Northern, resmî nikâh törenlerine ev sahipliği yapmak üzere Camden Belediyesi tarafından tam lisanslıdır.', imageAlt: 'Kişiselleştirilmiş menü kartıyla düğün masa düzeni' },
    { ...featuresEn[1], title: 'Etkinlik Alanları', text: 'Özel gününüzü kutlamak için özenle tasarlanmış üç etkinlik alanından dilediğinizi seçin.', imageAlt: 'Düğün yemeği için hazırlanmış The Carriage' },
    { ...featuresEn[2], title: 'Düğün Menüleri', text: 'Menülerimiz, mevsimlik malzemeler ve seçkin lezzetlerle kutlamanızı daha da özel kılmak üzere titizlikle hazırlanır.', imageAlt: 'Gelin buketinin yanında servis edilen kanepeler' },
    { ...featuresEn[3], title: 'Son Dokunuşlar', text: 'Göz alıcı buketlerden özenle hazırlanmış pastalara, gününüzü unutulmaz kılacak son dokunuşları sizin için tamamlıyoruz.', imageAlt: 'Mermer üzerinde altın düğün yüzükleri' },
  ] : featuresEn;
  const faqs = getFaqs(isTr);
  return (
    <>
      <EditorialIntro
        className="editorial-intro--top weddings-intro"
        headingFullWidth
        headingLevel="h1"
        tag={isTr ? "Londra'da Bir Otel Düğün Mekânı" : 'A London Hotel Wedding Venue'}
        title={isTr ? 'Tarih, mutluluğunuzla buluşuyor' : 'Where history meets your happily ever after'}
        image="/img/basic/weddings-carriage.webp"
        imageAlt="The Carriage dressed for a wedding dinner"
      >
        <p>
          <strong>{isTr ? "King's Cross ve St Pancras'ın kalbindeki Londra düğün mekânı Kaya Great Northern Hotel'e hoş geldiniz." : 'Welcome to Kaya Great Northern Hotel, a London hotel wedding venue in the heart of Kings Cross & St Pancras.'}</strong>
        </p>
        <p>
          {isTr ? "King's Cross ve Eurostar terminaline ev sahipliği yapan St Pancras International'ın hemen yanında yer alan otelimiz, düğün törenleri ve resepsiyonlar için tarihî zarafeti modern lüksle buluşturur. İster samimi bir buluşma ister daha büyük bir kutlama planlıyor olun; özenle restore edilmiş alanlarımız, seçkin mutfağımız ve size özel hizmetimiz, başından sonuna yalnızca size ait hissettiren bir gün yaratır." : 'Nestled beside King’s Cross and St Pancras, the hotel blends historic elegance with modern luxury for wedding ceremonies and receptions. Whether you’re planning an intimate gathering or a larger celebration, our beautifully restored spaces, exceptional cuisine and bespoke service create a day that feels personal from start to finish.'}
        </p>
        <p>
          {isTr ? 'Düğün mekânınızı ayırtmak için lütfen ' : 'Please contact '}<a href="mailto:events@gnhlondon.com">events@gnhlondon.com</a>{isTr ? ' adresinden bizimle iletişime geçin.' : ' to book your wedding venue.'}
        </p>
        <div className="editorial-intro-actions">
          <a className="btn intro-btn-solid" href={ENQUIRY_URL}>
            {isTr ? 'Talep Gönderin' : 'Make an Enquiry'}
          </a>
        </div>
      </EditorialIntro>

      {features.map((feature, index) => (
        <EditorialFeature
          key={feature.title}
          reverse={index % 2 === 0}
          title={feature.title}
          text={feature.text}
          image={feature.image}
          imageAlt={feature.imageAlt}
          href={isTr ? '/tr/toplanti-ve-etkinlik-talep-formu' : '/meetings-and-events-enquiry'}
          cta={isTr ? 'Talep Gönderin' : 'Make an Enquiry'}
          className="editorial-feature--square"
        />
      ))}

      <EnquirySection
        tag={isTr ? 'Talep' : 'Enquire'}
        title={isTr ? 'Düğününüzü birlikte planlayalım' : 'Plan your wedding with us'}
        ariaLabel={isTr ? 'Düğün talebi' : undefined}
      >
        <p>
          {isTr ? 'Tarihinizi, konuk sayınızı ve hayalinizdeki kutlamayı bizimle paylaşın; etkinlik ekibimiz müsaitlik durumu, alanlar ve düğün menüsü seçenekleriyle size dönüş yapsın.' : 'Share your date, guest numbers and the kind of celebration you have in mind — our events team will reply with availability, spaces and menu options for your wedding.'}
        </p>
      </EnquirySection>

      <SplitFaq compact tag={isTr ? 'SSS' : 'FAQs'} title={isTr ? 'Kaya GNH | Düğün SSS' : 'Kaya GNH | Wedding FAQs'} items={faqs} />
    </>
  );
}
