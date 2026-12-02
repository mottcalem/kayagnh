export const WHATS_ON_EVENTS = [
  {
    id: 'festive-season-2026',
    title: 'Festive Season 2026',
    text: 'Celebrate the season in the heart of King’s Cross — festive menus at RAILS Restaurant & Little Bar, or a private celebration in our event spaces.',
    image: '/img/basic/festive-home-card.jpg',
    imageAlt: 'Festive table setting at Kaya Great Northern Hotel',
    href: '/festive-season-2026',
  },
  {
    id: 'jazz-wednesdays',
    slug: 'jazz-wednesdays',
    title: 'Jazz Wednesdays at GNH Bar',
    text: 'Jazz Wednesdays at GNH Bar — Wednesdays, 6pm–8pm. Join us in GNH Bar every Wednesday for live jazz, soul and good vibes.',
    image: '/img/basic/jazz-wednesdays.webp',
    imageAlt: 'Jodie Shankland singing live at GNH Bar',
    href: '/whats-on/jazz-wednesdays',
    detail: {
      schedule: 'Wednesdays, 6pm–8pm',
      metaTitle: 'Jazz Wednesdays at GNH Bar',
      metaDescription:
        'Join us in GNH Bar every Wednesday for live jazz, soul and good vibes from the wonderful Jodie Shankland.',
      cta: { label: 'GNH Bar', href: '/gnh-bar' },
    },
  },
  {
    id: 'rails-afternoon-tea',
    slug: 'rails-afternoon-tea',
    title: "RAILS' Afternoon Tea",
    text: "RAILS' Afternoon Tea — embark on a culinary journey with our Afternoon Tea menu, inspired by the romance of railway travel.",
    image: '/img/basic/rails-afternoon-tea-new.jpg',
    imageAlt: 'Afternoon tea at RAILS Restaurant',
    href: '/whats-on/rails-afternoon-tea',
    detail: {
      detailImage: '/img/basic/rails-afternoon-tea-detail-new.jpg',
      metaTitle: "RAILS' Afternoon Tea",
      metaDescription:
        "Embark on a culinary journey with our Afternoon Tea menu, inspired by the iconic railways of the UK. Departing from King's Cross St Pancras.",
      paragraphs: [
        {
          text: 'Embark on a culinary journey with our Afternoon Tea menu, inspired by the iconic railways of the UK. Departing from King’s Cross St Pancras, this delectable experience celebrates regional delights from across the country.',
        },
        {
          text: 'Served with scones with jam and Cornish clotted cream and a pot of your chosen brew.',
        },
        {
          text: '*Vegetarian and Vegan Afternoon Tea also available on request with 24 hours notice*',
          italic: true,
        },
      ],
      ctas: [
        {
          label: 'Book Here',
          href: 'https://www.railslondon.com/reservations/',
          external: true,
        },
        {
          label: 'View Menu',
          href: '/menus/rails-afternoon-tea-2026.pdf',
          external: true,
        },
      ],
    },
  },
  {
    id: 'saturday-dj',
    slug: 'saturday-dj',
    title: 'Saturday DJ Sessions',
    text: 'Join us in Kaya GNH Bar every Saturday from 3pm – 8pm for live DJ sessions — funk, jazz, dance and more.',
    image: '/img/basic/saturday-dj.webp',
    imageAlt: 'Saturday DJ nights at GNH Bar',
    href: '/whats-on/saturday-dj',
    detail: {
      metaTitle: 'Saturday DJ Sessions',
      metaDescription:
        'Join us in Kaya GNH Bar every Saturday from 3pm – 8pm for live DJ sessions — funk, jazz, dance and more.',
    },
  },
  {
    id: 'day-use',
    slug: 'day-use',
    title: 'Day Use Rates',
    text: 'Available from 9am until 5pm. Rates from £189. Offer subject to availability.',
    image: '/img/basic/Couchette-Room-1.webp',
    imageAlt: 'Couchette room at Kaya Great Northern Hotel',
    href: '/whats-on/day-use',
    detail: {
      metaTitle: 'Day Use Rates',
      metaDescription:
        'Day use rooms at Kaya GNH — available from 9am until 5pm. Rates from £189. Offer subject to availability.',
      ctas: [
        {
          label: 'Sign up for the newsletter',
          href: '#newsletter',
        },
      ],
    },
  },
];

const TR_WHATS_ON_EVENTS = [
  {
    id: 'festive-season-2026',
    title: '2026 Yılbaşı Sezonu',
    text: 'Sezonu King’s Cross’un kalbinde kutlayın: RAILS Restaurant & Little Bar’ın özel menülerini keşfedin veya etkinlik alanlarımızda size özel bir kutlama düzenleyin.',
    image: '/img/basic/festive-home-card.jpg',
    imageAlt: 'Kaya Great Northern Hotel’de yılbaşı sofrası',
    href: '/festive-season-2026',
  },
  {
    id: 'jazz-wednesdays',
    slug: 'jazz-wednesdays',
    title: 'GNH Bar’da Caz Çarşambaları',
    text: 'Her çarşamba 18.00–20.00 saatleri arasında GNH Bar’da canlı caz, soul ve keyifli bir atmosfer sizleri bekliyor.',
    image: '/img/basic/jazz-wednesdays.webp',
    imageAlt: 'Jodie Shankland GNH Bar’da canlı performans sergilerken',
    href: '/whats-on/jazz-wednesdays',
    detail: {
      schedule: 'Çarşamba günleri, 18.00–20.00',
      metaTitle: 'GNH Bar’da Caz Çarşambaları',
      metaDescription: 'Her çarşamba GNH Bar’da Jodie Shankland eşliğinde canlı caz ve soul müziğin keyfini çıkarın.',
      description: 'Her çarşamba GNH Bar’da, Jodie Shankland eşliğinde canlı caz, soul ve keyifli bir atmosferin tadını çıkarmaya davetlisiniz.',
      cta: { label: 'GNH Bar', href: '/gnh-bar' },
    },
  },
  {
    id: 'rails-afternoon-tea',
    slug: 'rails-afternoon-tea',
    title: 'RAILS İkindi Çayı',
    text: 'Birleşik Krallık’ın simgeleşmiş demiryollarından ilham alan İkindi Çayı menümüzle lezzet dolu bir yolculuğa çıkın.',
    image: '/img/basic/rails-afternoon-tea-new.jpg',
    imageAlt: 'RAILS Restaurant’ta ikindi çayı',
    href: '/whats-on/rails-afternoon-tea',
    detail: {
      detailImage: '/img/basic/rails-afternoon-tea-detail-new.jpg',
      metaTitle: 'RAILS İkindi Çayı',
      metaDescription: 'King’s Cross St Pancras’tan yola çıkan, Birleşik Krallık demiryollarından ilham alan İkindi Çayı deneyimini keşfedin.',
      paragraphs: [
        { text: 'Birleşik Krallık’ın simgeleşmiş demiryollarından ilham alan İkindi Çayı menümüzle lezzet dolu bir yolculuğa çıkın. King’s Cross St Pancras’tan başlayan bu seçkin deneyim, ülkenin farklı bölgelerine özgü tatları bir araya getiriyor.' },
        { text: 'Reçel ve Cornwall kaymağı eşliğinde servis edilen çöreklerin yanı sıra seçtiğiniz çaydan bir demlik sunulur.' },
        { text: '*Vejetaryen ve vegan İkindi Çayı seçenekleri, 24 saat önceden bildirilmesi hâlinde sunulmaktadır.*', italic: true },
      ],
      ctas: [
        { label: 'Rezervasyon Yapın', href: 'https://www.railslondon.com/reservations/', external: true },
        { label: 'Menüyü İnceleyin', href: '/menus/rails-afternoon-tea-2026.pdf', external: true },
      ],
    },
  },
  {
    id: 'saturday-dj',
    slug: 'saturday-dj',
    title: 'Cumartesi DJ Etkinlikleri',
    text: 'Her cumartesi 15.00–20.00 saatleri arasında Kaya GNH Bar’da funk, caz, dans ve daha fazlasını sunan canlı DJ performanslarına katılın.',
    image: '/img/basic/saturday-dj.webp',
    imageAlt: 'GNH Bar’da cumartesi DJ etkinliği',
    href: '/whats-on/saturday-dj',
    detail: {
      metaTitle: 'Cumartesi DJ Etkinlikleri',
      metaDescription: 'Her cumartesi 15.00–20.00 saatleri arasında Kaya GNH Bar’daki canlı DJ performanslarına katılın.',
      description: 'Her cumartesi 15.00–20.00 saatleri arasında Kaya GNH Bar’da funk, caz ve dans müziğinden oluşan canlı DJ performanslarına davetlisiniz.',
    },
  },
  {
    id: 'day-use',
    slug: 'day-use',
    title: 'Gündüz Kullanım Fiyatları',
    text: '09.00–17.00 saatleri arasında geçerlidir. Fiyatlar £189’dan başlamaktadır. Teklif, müsaitlik durumuna bağlıdır.',
    image: '/img/basic/Couchette-Room-1.webp',
    imageAlt: 'Kaya Great Northern Hotel Couchette odası',
    href: '/whats-on/day-use',
    detail: {
      metaTitle: 'Gündüz Kullanım Fiyatları',
      metaDescription: 'Kaya GNH’de 09.00–17.00 saatleri arasında gündüz kullanım odaları £189’dan başlayan fiyatlarla sunulmaktadır.',
      description: '09.00–17.00 saatleri arasında geçerlidir. Fiyatlar £189’dan başlamaktadır.',
      enquireLabel: 'Hemen bilgi alın',
      availability: 'Teklif, müsaitlik durumuna bağlıdır.',
      ctas: [{ label: 'Bültene kaydolun', href: '#newsletter' }],
    },
  },
];

const EVENT_ALIASES = {
  'gnh-barda-caz-carsambalari': 'jazz-wednesdays',
  'rails-bes-cayi': 'rails-afternoon-tea',
  'cumartesi-dj-etkinlikleri': 'saturday-dj',
  'gunduz-kullanim-fiyatlari': 'day-use',
  'gnhbar-jazz': 'jazz-wednesdays',
  'friday-dj-nights': 'saturday-dj',
  'day-use-rates': 'day-use',
};

export function getWhatsOnEvents(locale = 'en') {
  return locale === 'tr' ? TR_WHATS_ON_EVENTS : WHATS_ON_EVENTS;
}

export function getWhatsOnEvent(slug, locale = 'en') {
  const canonicalSlug = EVENT_ALIASES[slug] || slug;
  return getWhatsOnEvents(locale).find((event) => event.slug === canonicalSlug);
}

export function getWhatsOnDetailSlugs(locale = 'en') {
  const slugs = getWhatsOnEvents(locale).filter((event) => event.detail).map((event) => event.slug);
  return locale === 'tr' ? [...slugs, 'gnh-barda-caz-carsambalari', 'cumartesi-dj-etkinlikleri', 'gunduz-kullanim-fiyatlari'] : slugs;
}

export function getWhatsOnEventHref(event, locale = 'en') {
  const paths = {
    'festive-season-2026': {
      en: '/festive-season-2026/',
      tr: '/tr/2026-festive-sezonu/',
    },
    'jazz-wednesdays': {
      en: '/events/gnhbar-jazz/',
      tr: '/tr/etkinlikler/gnh-barda-caz-carsambalari/',
    },
    'rails-afternoon-tea': {
      en: '/events/rails-afternoon-tea/',
      tr: '/tr/etkinlikler/rails-bes-cayi/',
    },
    'saturday-dj': {
      en: '/events/friday-dj-nights/',
      tr: '/tr/etkinlikler/cumartesi-dj-etkinlikleri/',
    },
    'day-use': {
      en: '/events/day-use-rates/',
      tr: '/tr/etkinlikler/gunduz-kullanim-fiyatlari/',
    },
  };
  return paths[event.id]?.[locale] || event.href;
}
