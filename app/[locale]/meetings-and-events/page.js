import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import EnquirySection from '@/components/EnquirySection';
import MeetingSpacesCarousel from '@/components/MeetingSpacesCarousel';
import { EditorialIntro, SplitFaq } from '@/components/Editorial';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({
    locale: isTr ? 'tr' : 'en',
    routeKey: 'meetings',
    title: isTr ? 'Toplantılar ve Özel Etkinlikler' : 'Meetings & Private Events',
    description: isTr
      ? "King's Cross ile St Pancras International'ın, Eurostar terminalinin hemen yanında toplantı odaları ve özel etkinlik alanları."
      : "Meeting rooms and private events at Kaya Great Northern Hotel beside King's Cross and St Pancras — The Carriage, Lounge, Mezzanine and RAILS.",
  });
}

const ENQUIRY_URL = '#enquiry';

const spacesEn = [
  {
    badge: 'The Carriage',
    imageAlt: 'The Carriage set up boardroom-style for a meeting',
    images: [
      {
        src: '/img/basic/meetings-carriage-3.png',
        alt: 'The Carriage private dining with candlelit table and station views',
        priority: true,
      },
      {
        src: '/img/basic/meetings-carriage-2.png',
        alt: 'The Carriage meeting room with U-shaped table setup',
      },
      {
        src: '/img/basic/meetings-carriage-1.png',
        alt: 'The Carriage boardroom with chandelier and teal seating',
      },
    ],
    text: "Boardroom-style space for 16 seated guests or up to 30 standing, with views of the King's Cross canopy.",
    meta: '16 seated · 30 standing',
  },
  {
    badge: 'RAILS',
    imageAlt: 'RAILS Restaurant set for a private dinner',
    images: [
      {
        src: '/img/basic/rails-interior-1.jpg',
        alt: 'RAILS dining room with curved banquette seating and pendant lights',
        priority: true,
      },
      {
        src: '/img/basic/rails-interior-2.jpg',
        alt: 'RAILS restaurant interior with marble tables and evening atmosphere',
      },
    ],
    text: 'RAILS Restaurant hosts up to 90 banquet guests, a calm setting where warm lighting, art-filled interiors and attentive service set the tone',
    meta: 'Up to 90 banquet',
  },
  {
    badge: 'The Mezzanine',
    image: '/img/basic/meetings-mezzanine.jpg',
    imageAlt: 'The Mezzanine with marble table, wood panelling and mirrored ceiling',
    text: 'Intimate semi-private space accommodating 8 seated or up to 15 standing, overlooking GNH Bar.',
    meta: '8 seated · 15 standing',
  },
  {
    badge: 'The Lounge',
    image: '/img/basic/meetings-lounge.webp',
    imageAlt: 'The Lounge at Kaya Great Northern Hotel lit by candlelight',
    text: 'First floor area leading off The Carriage — plush interiors and high ceilings for receptions and breakouts.',
    meta: 'Up to 60 combined',
  },
];

const copyTr = {
  tag: 'Toplantı Odaları ve Özel Etkinlikler',
  title: "King's Cross ve St Pancras'ta Toplantı Odaları",
  intro: "Kaya Great Northern Hotel, King's Cross İstasyonu ve Eurostar terminaline ev sahipliği yapan St Pancras International'ın hemen yanında toplantılar, özel etkinlikler ve yemekler için seçkin alanlar sunar. 1854 tarihli özgün Viktorya dönemi yapısındaki zarif iç mekânlarımız; toplantılar, akşam yemekleri ve kutlamalar için benzersiz bir atmosfer yaratır. Resmî düzenden özel davetlere kadar uyarlanabilen dört çok yönlü alandan dilediğinizi seçebilirsiniz.",
  enquire: 'Talep Gönderin',
  spacesLabel: 'Alanlarımız',
  tellUs: 'Etkinliğinizi bize anlatın',
  defaultText: 'Tarih, konuk sayısı ve etkinlik türü gibi birkaç ayrıntıyı paylaşın; etkinlik ekibimiz müsaitlik ve menü seçenekleriyle size dönüş yapsın.',
};

const spacesTr = [
  { ...spacesEn[0], imageAlt: 'The Carriage toplantı salonunun yönetim kurulu düzeni', text: "King's Cross çatısına bakan, 16 kişilik oturma veya 30 kişiye kadar ayakta davet düzenine uygun salon.", meta: '16 oturma · 30 ayakta' },
  { ...spacesEn[1], imageAlt: 'Özel akşam yemeği için hazırlanmış RAILS Restaurant', text: 'Sıcak aydınlatması, sanat eserleriyle bezeli iç mekânı ve özenli servisiyle 90 kişiye kadar ziyafet düzeni sunan sakin bir ortam.', meta: 'Ziyafet düzeninde 90 kişiye kadar' },
  { ...spacesEn[2], imageAlt: 'Mermer masası ve ahşap panelleriyle The Mezzanine', text: "GNH Bar'a bakan, 8 kişilik oturma veya 15 kişiye kadar ayakta düzene uygun samimi, yarı özel alan.", meta: '8 oturma · 15 ayakta' },
  { ...spacesEn[3], imageAlt: "Kaya Great Northern Hotel'deki The Lounge", text: "The Carriage'a açılan birinci kat alanı; resepsiyon ve ara toplantılar için konforlu iç mekânlar ve yüksek tavanlar.", meta: 'Birlikte 60 kişiye kadar' },
];

function getFaqs(isTr) {
  if (!isTr) return [
  {
    q: 'Where are your meeting rooms in Kings Cross located?',
    a: <p>Kaya Great Northern Hotel is nested <strong>between St Pancras International (Eurostar) and King&apos;s Cross station</strong>, with easy access to the Underground, buses and taxis.</p>,
  },
  {
    q: 'What meeting venues in Kings Cross do you offer?',
    a: <p>You can choose from <strong>The Carriage</strong>, <strong>Lounge 1 &amp; Lounge 2</strong>, and <strong>The Mezzanine</strong>, plus dining-led options in <Link href="/rails-restaurant">RAILS Restaurant</Link> and Little Bar.</p>,
  },
  {
    q: 'What capacity does The Carriage have for meetings and events?',
    a: <p>The Carriage accommodates <strong>16 boardroom</strong> (seated meeting), and <strong>up to 30</strong> for a cocktail reception.</p>,
  },
  {
    q: 'Can the Lounge be used for breakout space or drinks receptions?',
    a: <p>Yes – <strong>Lounge 1</strong> and <strong>Lounge 2</strong> can host <strong>25</strong> each for a cocktail reception, or <strong>up to 60</strong> when combined.</p>,
  },
  {
    q: 'What is the Mezzanine best for, and what’s the capacity?',
    a: <p>The Mezzanine is suited to an intimate drinks party or work catch-up. It can host <strong>12</strong> for a cocktail reception or <strong>8 boardroom</strong>, and has a <strong>42” TV with HDMI</strong>.</p>,
  },
  {
    q: 'Do you have hotel rooms, a bar and a restaurant for meeting attendees?',
    a: (
      <p>
        Yes – attendees can stay on-site in our <Link href="/our-rooms">hotel rooms</Link>, with options for drinks at{' '}
        <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link> and dining at <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>.
      </p>
    ),
  },
  ];
  return [
    { q: "King's Cross'taki toplantı odalarınız nerede?", a: <p>Kaya Great Northern Hotel, <strong>St Pancras International (Eurostar) ile King&apos;s Cross İstasyonu arasında</strong> yer alır; metro, otobüs ve taksi bağlantılarına kolay erişim sunar.</p> },
    { q: "King's Cross'ta hangi toplantı alanlarını sunuyorsunuz?", a: <p><strong>The Carriage</strong>, <strong>Lounge 1 ve Lounge 2</strong> ile <strong>The Mezzanine</strong> arasından seçim yapabilir; yemek odaklı etkinlikler için <Link href="/rails-restaurant">RAILS Restaurant</Link> ve Little Bar&apos;ı değerlendirebilirsiniz.</p> },
    { q: 'The Carriage kaç kişiliktir?', a: <p>The Carriage, yönetim kurulu düzeninde <strong>16 kişiyi</strong>, kokteyl resepsiyonunda ise <strong>30 kişiye kadar</strong> konuğu ağırlar.</p> },
    { q: 'The Lounge ara toplantı veya içecek resepsiyonu için kullanılabilir mi?', a: <p>Evet. <strong>Lounge 1</strong> ve <strong>Lounge 2</strong> ayrı ayrı 25, birlikte kullanıldığında ise <strong>60 kişiye kadar</strong> kokteyl resepsiyonu düzenine uygundur.</p> },
    { q: 'The Mezzanine hangi etkinlikler için uygundur ve kapasitesi nedir?', a: <p>The Mezzanine, samimi içecek davetleri veya iş buluşmaları için idealdir. Kokteyl düzeninde <strong>12</strong>, yönetim kurulu düzeninde <strong>8 kişiyi</strong> ağırlar ve <strong>HDMI bağlantılı 42 inç TV</strong> sunar.</p> },
    { q: 'Katılımcılar için otel odaları, bar ve restoran var mı?', a: <p>Evet. Katılımcılar <Link href="/our-rooms">otel odalarımızda</Link> konaklayabilir, <Link href="/gnh-bar">GNH Bar &amp; Terrace</Link>&apos;ta içeceklerini, <Link href="/rails-restaurant">RAILS Restaurant &amp; Little Bar</Link>&apos;da yemeklerini keyifle deneyimleyebilir.</p> },
  ];
}

export default async function MeetingsPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const tr = copyTr;
  const spaces = isTr ? spacesTr : spacesEn;
  const faqs = getFaqs(isTr);
  return (
    <>
      <EditorialIntro
        className="editorial-intro--top"
        headingFullWidth
        tag={isTr ? tr.tag : 'Meeting Rooms & Private Events'}
        title={isTr ? tr.title : 'Meeting Rooms in King’s Cross & St Pancras'}
        image="/img/basic/meetings-carriage.webp"
        imageAlt="The Carriage meeting room at Kaya Great Northern Hotel"
      >
        <p>
          {isTr ? tr.intro : 'Kaya Great Northern Hotel offers meeting rooms beside King’s Cross Station and St Pancras International — ideal for private events and private dining. Set within an original Victorian railway hotel built in 1854, our elegant interiors provide a distinctive backdrop for meetings, dinners and celebrations. Choose from four versatile spaces, adaptable from formal set-ups to private parties and dining rooms.'}
        </p>
        <div className="editorial-intro-actions">
          <a className="btn intro-btn-solid" href={ENQUIRY_URL}>{isTr ? tr.enquire : 'Make an Enquiry'}</a>
          <a className="btn intro-btn-ghost" href="#spaces">{isTr ? tr.spacesLabel : 'Our Spaces'}</a>
        </div>
      </EditorialIntro>

      <section className="section bar-card-section bar-card-section--dark" id="spaces" aria-label={isTr ? tr.spacesLabel : 'Our Spaces'}>
        <div className="container">
          <span className="editorial-eyebrow bar-card-section-eyebrow">{isTr ? tr.spacesLabel : 'Our Spaces'}</span>
          <div className="reveal">
            <MeetingSpacesCarousel spaces={spaces} enquiryUrl={ENQUIRY_URL} enquiryLabel={isTr ? tr.enquire : 'Make an Enquiry'} carouselLabel={isTr ? 'Toplantı ve etkinlik alanları' : 'Meeting and event spaces'} />
          </div>
        </div>
      </section>

      <EnquirySection title={isTr ? tr.tellUs : 'Tell us about your event'} ariaLabel={isTr ? 'Toplantı ve etkinlik talebi' : undefined} defaultText={isTr ? tr.defaultText : undefined} />

      <SplitFaq compact tag={isTr ? 'SSS' : 'FAQs'} title={isTr ? 'Etkinliğinizi planlayın' : 'Planning your event'} items={faqs} />
    </>
  );
}
