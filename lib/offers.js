// Rendered as a compact two-card grid on /special-offers.
export const OFFERS = [
  {
    id: 'kaya-club-rewards',
    badge: 'Offers',
    title: 'Kaya Club Rewards',
    text: 'Designed to enhance every stay, Kaya Club Rewards offers privileged access to exclusive events and seasonal campaigns across Kaya Hotels & Resorts and Kaya Palazzo Hotels & Resorts.',
    image: '/img/basic/KAYA-CLUB-SAYFASI-LOGO-DEGISIMI.webp',
    imageAlt: 'Kaya Club Rewards',
    fitContain: true,
    href: 'https://kayahotels.com/en/kaya-club/',
    cta: 'Read More',
  },
  {
    id: 'website-special',
    badge: 'Offers',
    title: 'Website Special | 5% Off',
    text: 'Enjoy 5% Off on Flexible Stays | Benefit from an exclusive 5% discount on Flexible stays when booking directly through our official website.',
    image: '/img/basic/offers-website-special.webp',
    imageAlt: 'Victorian Room at Kaya Great Northern Hotel',
    book: true,
    cta: 'Book Direct',
  },
];

const TR_OFFERS = [
  {
    id: 'kaya-club-rewards',
    badge: 'Teklifler',
    title: 'Kaya Club Rewards',
    text: 'Her konaklamanızı daha ayrıcalıklı kılmak üzere tasarlanan Kaya Club Rewards; Kaya Hotels & Resorts ve Kaya Palazzo Hotels & Resorts bünyesindeki özel etkinliklere ve sezonluk kampanyalara öncelikli erişim sunar.',
    image: '/img/basic/KAYA-CLUB-SAYFASI-LOGO-DEGISIMI.webp',
    imageAlt: 'Kaya Club Rewards',
    fitContain: true,
    href: 'https://kayahotels.com/tr/kaya-club/',
    cta: 'Detaylı Bilgi',
  },
  {
    id: 'website-special',
    badge: 'Teklifler',
    title: 'Web Sitesine Özel | %5 İndirim',
    text: 'Resmî web sitemiz üzerinden doğrudan rezervasyon yaparak esnek konaklamalarda size özel %5 indirimden yararlanın.',
    image: '/img/basic/offers-website-special.webp',
    imageAlt: 'Kaya Great Northern Hotel Victorian odası',
    book: true,
    cta: 'Doğrudan Rezervasyon',
  },
];

export function getOffers(locale = 'en') {
  return locale === 'tr' ? TR_OFFERS : OFFERS;
}
