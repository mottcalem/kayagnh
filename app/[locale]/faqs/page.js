import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHero from '@/components/PageHero';
import FaqAccordion from '@/components/FaqAccordion';
import { SITE } from '@/lib/site';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({
    locale: isTr ? 'tr' : 'en',
    routeKey: 'faqs',
    title: isTr ? 'Sıkça Sorulan Sorular' : 'FAQs',
    description: isTr ? 'Kaya Great Northern Hotel hakkında giriş-çıkış saatleri, evcil hayvanlar, otopark, olanaklar ve diğer sıkça sorulan sorular.' : 'Frequently asked questions about Kaya Great Northern Hotel — check-in, pets, parking, amenities and more.',
  });
}

const faqsEn = [
  {
    q: 'What are the check-in and check-out times at Kaya Great Northern Hotel?',
    a: (
      <p>
        The check-in time at Great Northern is <strong>15:00</strong> and the check-out time is{' '}
        <strong>11:00</strong>.
      </p>
    ),
  },
  {
    q: 'Does Kaya Great Northern Hotel allow pets?',
    a: (
      <p>
        Pets are allowed, but it is always best to call ahead to confirm. Maximum pet weight is 20kgs and the
        non-refundable pet fee per stay is £50.
      </p>
    ),
  },
  {
    q: 'What are the parking options at Kaya Great Northern Hotel?',
    a: (
      <p>
        There is no on-site parking at the hotel, but we recommend St. Pancras International Parking as a nearby
        option if you&apos;re driving:{' '}
        <a href="https://stpancras.com/parking" target="_blank" rel="noopener noreferrer">
          https://stpancras.com/parking
        </a>
      </p>
    ),
  },
  {
    q: 'What property amenities are available at Kaya Great Northern Hotel?',
    a: (
      <ul className="faq-amenities-list">
        <li>2 Restaurants</li>
        <li>3 Meeting Spaces</li>
        <li>Free Wi-Fi</li>
        <li>Room Service</li>
        <li>Wake-Up Calls</li>
        <li>Daily Housekeeping</li>
        <li>Turndown Service</li>
        <li>Digital Check In</li>
        <li>Service Request</li>
        <li>Guest Room Entertainment</li>
      </ul>
    ),
  },
  {
    q: 'Does Kaya Great Northern Hotel have in-room Wi-Fi?',
    a: <p>Yes, Kaya Great Northern Hotel has in-room Wi-Fi available to hotel guests.</p>,
  },
  {
    q: 'Does the hotel serve breakfast?',
    a: (
      <p>
        Yes, breakfast is available daily and can be enjoyed in our 1st floor restaurant, RAILS Restaurant &amp;
        Little Bar, or ordered via room service.
      </p>
    ),
  },
  {
    q: 'Is there a gym or fitness centre at the hotel?',
    a: (
      <p>
        The Kaya Great Northern Hotel does not have a fitness centre on-site, but we have partnered with a local gym
        located just a 5-minute walk from the hotel. Guests can enjoy complimentary access to their full range of
        facilities — please speak to our reception team for details on passes and opening hours.
      </p>
    ),
  },
  {
    q: 'Do you offer luggage storage?',
    a: <p>Yes, luggage storage is available for guests before check-in and after check-out.</p>,
  },
  {
    q: 'Is the hotel accessible for guests with reduced mobility?',
    a: (
      <p>
        Yes, we have accessible guest rooms and facilities. Please contact us in advance so we can make arrangements
        to meet your needs.
      </p>
    ),
  },
  {
    q: 'Does the hotel provide cots for children?',
    a: <p>Yes, cots are available free of charge on request.</p>,
  },
  {
    q: 'What is the closest airport to Kaya Great Northern Hotel?',
    a: (
      <p>
        The closest airport to Kaya Great Northern Hotel is Heathrow Airport (LHR). LHR is located approximately
        24.0 KM from the hotel.
      </p>
    ),
  },
  {
    q: 'Does Kaya Great Northern Hotel have electric vehicle charging stations?',
    a: <p>No, Kaya Great Northern Hotel does not have electric charging stations.</p>,
  },
];

const faqsTr = [
  { q: "Kaya Great Northern Hotel'e giriş ve çıkış saatleri nedir?", a: <p>Otele giriş saati <strong>15.00</strong>, çıkış saati ise <strong>11.00</strong>&apos;dir.</p> },
  { q: 'Kaya Great Northern Hotel evcil hayvan kabul ediyor mu?', a: <p>Evcil hayvan kabul edilmektedir; yine de önceden arayarak teyit etmenizi öneririz. Evcil hayvanlar en fazla 20 kg olabilir ve konaklama başına iade edilmeyen ücret £50&apos;dir.</p> },
  { q: "Kaya Great Northern Hotel'in otopark seçenekleri nelerdir?", a: <p>Otel bünyesinde otopark bulunmamaktadır. Araçla geliyorsanız yakındaki <a href="https://stpancras.com/parking" target="_blank" rel="noopener noreferrer">St. Pancras International Parking</a>&apos;i öneririz.</p> },
  { q: 'Otelde hangi olanaklar sunuluyor?', a: <ul className="faq-amenities-list"><li>2 Restoran</li><li>3 Toplantı Alanı</li><li>Ücretsiz Wi-Fi</li><li>Oda Servisi</li><li>Uyandırma Servisi</li><li>Günlük Oda Temizliği</li><li>Akşam Oda Hazırlama Servisi</li><li>Dijital Giriş</li><li>Hizmet Talebi</li><li>Oda İçi Eğlence</li></ul> },
  { q: 'Odalarda Wi-Fi var mı?', a: <p>Evet, otel misafirlerimiz odalarda Wi-Fi hizmetinden yararlanabilir.</p> },
  { q: 'Otelde kahvaltı servis ediliyor mu?', a: <p>Evet. Kahvaltı her gün birinci kattaki RAILS Restaurant &amp; Little Bar&apos;da servis edilir; dilerseniz oda servisinden de sipariş verebilirsiniz.</p> },
  { q: 'Otelde spor salonu veya fitness merkezi var mı?', a: <p>Otel bünyesinde fitness merkezi bulunmamaktadır; ancak yalnızca 5 dakikalık yürüme mesafesindeki yerel bir spor salonuyla iş birliğimiz vardır. Misafirler tüm olanaklardan ücretsiz yararlanabilir. Giriş kartları ve çalışma saatleri için resepsiyon ekibimizle görüşebilirsiniz.</p> },
  { q: 'Bagaj muhafaza hizmeti sunuyor musunuz?', a: <p>Evet, misafirlerimiz giriş öncesinde ve çıkış sonrasında bagaj muhafaza hizmetinden yararlanabilir.</p> },
  { q: 'Otel hareket kabiliyeti kısıtlı misafirler için erişilebilir mi?', a: <p>Evet, erişilebilir odalarımız ve tesislerimiz bulunmaktadır. İhtiyaçlarınıza uygun hazırlıkları yapabilmemiz için lütfen önceden bizimle iletişime geçin.</p> },
  { q: 'Çocuklar için bebek yatağı sağlıyor musunuz?', a: <p>Evet, talep üzerine ücretsiz bebek yatağı sağlanır.</p> },
  { q: "Kaya Great Northern Hotel'e en yakın havalimanı hangisidir?", a: <p>En yakın havalimanı, otele yaklaşık 24 km mesafedeki Heathrow Havalimanı&apos;dır (LHR).</p> },
  { q: 'Otelde elektrikli araç şarj istasyonu var mı?', a: <p>Hayır, otel bünyesinde elektrikli araç şarj istasyonu bulunmamaktadır.</p> },
];

export default async function FaqsPage() {
  const isTr = (await getLocale()) === 'tr';
  const faqs = isTr ? faqsTr : faqsEn;
  return (
    <>
      <PageHero
        image="/img/basic/gnh-hero-exterior-1600_3.webp"
        tag={isTr ? 'SSS' : 'FAQ'}
        title={isTr ? 'Bilmenizde Fayda Var' : 'Good to Know'}
        description={isTr ? 'Konaklamanızı kolaylaştıracak net yanıtlar.' : 'Clear answers for a smoother stay.'}
      />

      <section className="section faq-categories faqs-page">
        <div className="container">
          <h2 className="faqs-page-title">{isTr ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="contact-small-cta faqs-contact-cta">
        <div className="container">
          <p>
            {isTr ? 'Sorunuzun yanıtını burada bulamadıysanız bizi ' : "If you can't find the answer to your question here, please contact us on "}{' '}
            <a href={SITE.phoneHref}>{SITE.phone}</a>{isTr ? ' numarasından veya ' : ' or email '}
            <a href="mailto:INFO@GNHLONDON.COM">INFO@GNHLONDON.COM</a>{isTr ? ' adresinden e-posta yoluyla bize ulaşabilirsiniz.' : '.'}
          </p>
          <Link href="/contact" className="btn btn-primary faqs-contact-btn">
            {isTr ? 'Bize Ulaşın' : 'Contact Us'} ↗
          </Link>
        </div>
      </section>
    </>
  );
}
