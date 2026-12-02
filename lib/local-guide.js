export const LOCAL_GUIDE_CARDS = [
  {
    id: 'autumn-winter',
    badge: 'Autumn & Winter Guide',
    text: 'Cosy indoor culture, crisp walks and festive pop-ups — the best of London in the colder months, from King’s Cross.',
    image: '/img/basic/local-guide-card-autumn.webp',
    imageAlt: 'Autumn along the Thames — bench, leaves and London skyline',
    href: '/local-guide/things-to-do-in-autumn-winter/',
  },
  {
    id: 'spring-summer',
    badge: 'Spring & Summer Guide',
    text: 'Discover the best things to do in London in spring and summer 2026.',
    image: '/img/basic/local-guide-card-spring.webp',
    imageAlt: 'London in spring — parks and city views',
    href: '/local-guide/things-to-do-in-summer/',
  },
  {
    id: 'local-discounts',
    badge: 'Local Discounts',
    text: "Explore King's Cross and enjoy exclusive local discounts as our guest.",
    image: '/img/basic/local-guide-card-discounts.webp',
    imageAlt: 'Outdoor dining near King’s Cross',
    href: '/local-discounts/',
  },
  {
    id: 'discover-hotel',
    badge: 'Discover Kaya Great Northern Hotel',
    text: 'Let us take care of your visit with the quirks and perks of a boutique luxury experience in a Victorian railway hotel.',
    textEmphasis: ['boutique luxury'],
    image: '/img/basic/local-guide-card-hotel.webp',
    imageAlt: 'Pantry at Kaya Great Northern Hotel',
    href: '/local-guide/whats-on-great-northern-hotel/',
  },
  {
    id: 'london-favourites',
    badge: 'London Favourites',
    text: 'Take a look at our top 5 must-visits for London. Plan your perfect visit and discover journey times from our door.',
    textEmphasis: ['top 5', 'discover journey times'],
    image: '/img/basic/local-guide-card-favourites.webp',
    imageAlt: 'Tower of London',
    href: '/local-guide/london-favourites/',
  },
  {
    id: 'kings-cross',
    badge: "King's Cross",
    text: 'Our list of local favourites make your trip all the more colourful, and the memories richer.',
    textEmphasis: ['local favourites'],
    image: '/img/basic/local-guide-card-kings-cross.webp',
    imageAlt: "King's Cross — Coal Drops Yard and neighbourhood",
    href: '/local-guide/kings-cross-favourites/',
  },
  {
    id: 'why-camden',
    badge: 'Why visit Camden',
    text: 'Home to dazzling markets, quaint canals and vibrant scenery — a must-visit whatever the weather!',
    image: '/img/basic/local-guide-card-camden.webp',
    imageAlt: 'Colourful umbrellas at Camden Market',
    href: '/local-guide/why-visit-camden/',
  },
];

const TR_LOCAL_GUIDE_CARDS = [
  {
    id: 'autumn-winter',
    badge: 'Sonbahar ve Kış Rehberi',
    text: 'Sıcacık kültür durakları, serin havada yürüyüşler ve sezonluk etkinliklerle Londra’nın soğuk aylardaki en güzel hâlini King’s Cross’tan keşfedin.',
    image: '/img/basic/local-guide-card-autumn.webp',
    imageAlt: 'Sonbaharda Thames kıyısı ve Londra silüeti',
    href: '/tr/yerel-rehber/kings-cross-sonbahar-kis-rehberi/',
  },
  {
    id: 'spring-summer',
    badge: 'İlkbahar ve Yaz Rehberi',
    text: '2026 ilkbahar ve yaz aylarında Londra’da yapabileceğiniz en güzel aktiviteleri keşfedin.',
    image: '/img/basic/local-guide-card-spring.webp',
    imageAlt: 'İlkbaharda Londra parkları ve şehir manzarası',
    href: '/local-guide/things-to-do-in-summer/',
  },
  {
    id: 'local-discounts',
    badge: 'Yerel İndirimler',
    text: 'King’s Cross’u keşfederken otel misafirlerimize özel yerel indirimlerden yararlanın.',
    image: '/img/basic/local-guide-card-discounts.webp',
    imageAlt: 'King’s Cross yakınında açık havada yemek',
    href: '/tr/yerel-indirimler/',
  },
  {
    id: 'discover-hotel',
    badge: 'Kaya Great Northern Hotel’i Keşfedin',
    text: 'Victorian döneminden kalma tarihi bir otelde butik lüksün kendine özgü ayrıcalıklarıyla ziyaretinizi özenle planlayalım.',
    textEmphasis: ['butik lüksün'],
    image: '/img/basic/local-guide-card-hotel.webp',
    imageAlt: 'Kaya Great Northern Hotel Pantry alanı',
    href: '/tr/yerel-rehber/kaya-great-northern-hotelde-neler-var/',
  },
  {
    id: 'london-favourites',
    badge: 'Londra’nın Vazgeçilmezleri',
    text: 'Londra’da mutlaka görülmesi gereken 5 favori durağımıza göz atın ve kapımızdan ulaşım sürelerini keşfederek ziyaretinizi planlayın.',
    textEmphasis: ['5 favori', 'ulaşım sürelerini keşfederek'],
    image: '/img/basic/local-guide-card-favourites.webp',
    imageAlt: 'Londra Kulesi',
    href: '/tr/yerel-rehber/kaya-gnh-favorileri/',
  },
  {
    id: 'kings-cross',
    badge: 'King’s Cross',
    text: 'Bölgedeki favori duraklarımız, seyahatinize renk ve anılarınıza zenginlik katacak.',
    textEmphasis: ['favori duraklarımız'],
    image: '/img/basic/local-guide-card-kings-cross.webp',
    imageAlt: 'King’s Cross, Coal Drops Yard ve çevresi',
    href: '/tr/yerel-rehber/kings-cross/',
  },
  {
    id: 'why-camden',
    badge: 'Camden’ı Neden Ziyaret Etmelisiniz?',
    text: 'Göz alıcı pazarları, şirin kanalları ve canlı atmosferiyle Camden, hava nasıl olursa olsun görülmeye değer.',
    image: '/img/basic/local-guide-card-camden.webp',
    imageAlt: 'Camden Market’taki renkli şemsiyeler',
    href: '/tr/yerel-rehber/neden-camden/',
  },
];

export function getLocalGuideCards(locale = 'en') {
  // The first two cards point to English-only editorial posts; do not expose
  // dead Turkish detail links until localized posts are published.
  return locale === 'tr' ? TR_LOCAL_GUIDE_CARDS.slice(2) : LOCAL_GUIDE_CARDS;
}
