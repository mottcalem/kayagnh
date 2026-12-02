/**
 * Canonical URL inventory for the WordPress → Next.js cut-over.
 *
 * Keep this file as the single source of truth for redirects, locale switching,
 * sitemap generation and the pre-launch URL parity check.
 */
export const ROUTES = [
  { key: 'home', en: '/', tr: '/tr/' },
  { key: 'rooms', en: '/our-rooms/', tr: '/tr/odalar/' },
  { key: 'room-couchette', en: '/our-rooms/couchette-room/', tr: '/tr/odalar/couchette-room/' },
  { key: 'room-edwardian', en: '/our-rooms/edwardian-room/', tr: '/tr/odalar/edwardian-room/' },
  { key: 'room-heritage', en: '/our-rooms/heritage-room/', tr: '/tr/odalar/heritage-room/' },
  { key: 'room-victorian', en: '/our-rooms/victorian-room/', tr: '/tr/odalar/victorian-room/' },
  { key: 'food-drink', en: '/restaurants-and-bars/', tr: '/tr/restoranlar-ve-barlar/' },
  { key: 'gnh-bar', en: '/restaurants-and-bars/gnh-bar/', tr: '/tr/restoranlar-ve-barlar/gnh-bar/' },
  {
    key: 'rails-restaurant',
    en: '/restaurants-and-bars/kings-cross-restaurant/',
    tr: '/tr/restoranlar-ve-barlar/rails-restoran/',
  },
  { key: 'little-bar', en: '/restaurants-and-bars/little-bar/', tr: '/tr/restoranlar-ve-barlar/little-bar/' },
  {
    key: 'meetings',
    en: '/meetings-and-private-events/',
    tr: '/tr/toplantilar-ve-ozel-yemekler/',
  },
  {
    key: 'meetings-enquiry',
    en: '/meetings-and-events-enquiry/',
    tr: '/tr/toplanti-ve-etkinlik-talep-formu/',
  },
  { key: 'weddings', en: '/weddings/', tr: '/tr/dugun/' },
  { key: 'offers', en: '/special-offers/', tr: '/tr/teklifler/' },
  { key: 'whats-on', en: '/whats-on/', tr: '/tr/teklifler-etkinlikler/' },
  { key: 'local-guide', en: '/local-guide/', tr: '/tr/yerel-rehber/' },
  {
    key: 'guide-autumn-winter',
    en: '/local-guide/things-to-do-in-autumn-winter/',
    tr: '/tr/yerel-rehber/kings-cross-sonbahar-kis-rehberi/',
  },
  {
    key: 'guide-whats-on',
    en: '/local-guide/whats-on-great-northern-hotel/',
    tr: '/tr/yerel-rehber/kaya-great-northern-hotelde-neler-var/',
  },
  {
    key: 'guide-favourites',
    en: '/local-guide/london-favourites/',
    tr: '/tr/yerel-rehber/kaya-gnh-favorileri/',
  },
  {
    key: 'guide-kings-cross',
    en: '/local-guide/kings-cross-favourites/',
    tr: '/tr/yerel-rehber/kings-cross/',
  },
  { key: 'guide-camden', en: '/local-guide/why-visit-camden/', tr: '/tr/yerel-rehber/neden-camden/' },
  { key: 'local-discounts', en: '/local-discounts/', tr: '/tr/yerel-indirimler/' },
  { key: 'contact', en: '/contact-us/', tr: '/tr/iletisim/' },
  { key: 'faqs', en: '/frequently-asked-questions/', tr: '/tr/sikca-sorulan-sorular/' },
  { key: 'about', en: '/about/', tr: '/tr/hakkimizda/' },
  { key: 'sustainability', en: '/sustainability/', tr: '/tr/kaya-great-northern-hotelde-surdurulebilirlik/' },
  { key: 'press', en: '/press/', tr: '/tr/basin/' },
  { key: 'careers', en: '/careers/', tr: '/tr/kariyer/' },
  { key: 'privacy', en: '/privacy-notice/', tr: '/tr/gizlilik-bildirimi/' },
  {
    key: 'modern-slavery',
    en: '/modern-slavery-act-statement/',
    tr: '/tr/modern-kolelik-ve-insan-ticareti-beyani/',
  },
  { key: 'offer-kaya-club', en: '/offers/kaya-club-rewards/', tr: '/tr/teklifler/kaya-club-rewards-2/' },
  {
    key: 'offer-black-friday',
    en: '/offers/kaya-club-rewards-black-friday/',
    tr: '/tr/teklifler/kaya-club-black-friday-kampanyasi/',
  },
  {
    key: 'offer-website',
    en: '/offers/website-special-5-off/',
    tr: '/tr/teklifler/websiteye-ozel-5-indirim-ayricaligi/',
  },
  { key: 'event-afternoon-tea', en: '/events/rails-afternoon-tea/', tr: '/tr/etkinlikler/rails-bes-cayi/' },
  { key: 'event-jazz', en: '/events/gnhbar-jazz/', tr: '/tr/etkinlikler/gnh-barda-caz-carsambalari/' },
  {
    key: 'event-dj',
    en: '/events/friday-dj-nights/',
    tr: '/tr/etkinlikler/cumartesi-dj-etkinlikleri/',
  },
  { key: 'event-day-use', en: '/events/day-use-rates/', tr: '/tr/etkinlikler/gunduz-kullanim-fiyatlari/' },
  { key: 'category-offers', en: '/category/offers/', tr: '/tr/category/teklifler/' },
  { key: 'category-events', en: '/category/events/', tr: '/tr/category/etkinlikler/' },
  { key: 'festive-2026', en: '/festive-season-2026/', tr: '/tr/2026-festive-sezonu/' },
  { key: 'event-christmas', en: '/events/christmas-day-at-gnh/', tr: '/tr/etkinlikler/gnhde-noel-gunu/' },
  {
    key: 'event-new-year',
    en: '/events/nyedinnerjazz/',
    tr: '/tr/etkinlikler/yilbasi-aksam-yemegi-ve-caz/',
  },
];

export const EN_ONLY_ROUTES = [
  '/terms-conditions/',
  '/about/guest-information/',
  '/about/awards/',
  '/about/history-heritage/',
  '/group-bookings/',
  '/kings-cross-hotel/',
  '/thanks-for-dining/',
  '/local-guide/things-to-do-in-summer/',
  '/local-guide/kings-coronation-hotel-package/',
  '/hotel-experiences-in-kings-cross/',
  '/blogs/',
];

export const BLOG_ROUTES = [
  '/blogs-en/london-autumn-winter-kings-cross-st-pancras/',
  '/blogs-en/things-to-do-london-spring-summer-2026/',
  '/blogs-en/easter-kings-cross-kaya-gnh/',
  '/blogs-en/afternoon-tea-in-london-britains-favourite-tradition/',
];

const normalize = (pathname) => {
  if (!pathname) return '/';
  const clean = pathname.split(/[?#]/)[0].replace(/\/+/g, '/');
  return clean === '/' ? '/' : `${clean.replace(/\/$/, '')}/`;
};

const byPath = new Map(
  ROUTES.flatMap((route) => [
    [normalize(route.en), { ...route, locale: 'en', counterpart: route.tr }],
    [normalize(route.tr), { ...route, locale: 'tr', counterpart: route.en }],
  ]),
);

export function getRouteByPath(pathname) {
  return byPath.get(normalize(pathname));
}

export function getLocalizedPath(pathname, locale) {
  const route = getRouteByPath(pathname);
  if (!route) return locale === 'tr' ? '/tr/' : '/';
  return locale === 'tr' ? route.tr : route.en;
}

export const ALL_CANONICAL_ROUTES = [
  ...ROUTES.flatMap(({ en, tr }) => [en, tr]),
  ...EN_ONLY_ROUTES,
  ...BLOG_ROUTES,
];
