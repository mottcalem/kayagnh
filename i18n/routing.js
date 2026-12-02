import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'tr'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/our-rooms': { en: '/our-rooms', tr: '/odalar' },
    '/rooms/couchette': { en: '/our-rooms/couchette-room', tr: '/odalar/couchette-room' },
    '/rooms/edwardian': { en: '/our-rooms/edwardian-room', tr: '/odalar/edwardian-room' },
    '/rooms/heritage': { en: '/our-rooms/heritage-room', tr: '/odalar/heritage-room' },
    '/rooms/victorian': { en: '/our-rooms/victorian-room', tr: '/odalar/victorian-room' },
    '/gnh-bar': { en: '/restaurants-and-bars/gnh-bar', tr: '/restoranlar-ve-barlar/gnh-bar' },
    '/rails-restaurant': {
      en: '/restaurants-and-bars/kings-cross-restaurant',
      tr: '/restoranlar-ve-barlar/rails-restoran',
    },
    '/rails-little-bar': { en: '/restaurants-and-bars/little-bar', tr: '/restoranlar-ve-barlar/little-bar' },
    '/meetings-and-events': { en: '/meetings-and-private-events', tr: '/toplantilar-ve-ozel-yemekler' },
    '/meetings-and-events-enquiry': {
      en: '/meetings-and-events-enquiry',
      tr: '/toplanti-ve-etkinlik-talep-formu',
    },
    '/weddings': { en: '/weddings', tr: '/dugun' },
    '/special-offers': { en: '/special-offers', tr: '/teklifler' },
    '/whats-on': { en: '/whats-on', tr: '/teklifler-etkinlikler' },
    '/blogs': { en: '/blogs', tr: '/bloglar' },
    '/blogs/[slug]': { en: '/blogs-en/[slug]', tr: '/bloglar/[slug]' },
    '/local-guide': { en: '/local-guide', tr: '/yerel-rehber' },
    '/contact': { en: '/contact-us', tr: '/iletisim' },
    '/faqs': { en: '/frequently-asked-questions', tr: '/sikca-sorulan-sorular' },
    '/careers': { en: '/careers', tr: '/kariyer' },
    '/privacy-policy': { en: '/privacy-notice', tr: '/gizlilik-bildirimi' },
    '/modern-slavery-statement': {
      en: '/modern-slavery-act-statement',
      tr: '/modern-kolelik-ve-insan-ticareti-beyani',
    },
    '/festive-season-2026': { en: '/festive-season-2026', tr: '/2026-festive-sezonu' },
    '/offers/christmas-day-at-gnh': {
      en: '/events/christmas-day-at-gnh',
      tr: '/etkinlikler/gnhde-noel-gunu',
    },
    '/offers/kaya-club-rewards-black-friday': {
      en: '/offers/kaya-club-rewards-black-friday',
      tr: '/teklifler/kaya-club-black-friday-kampanyasi',
    },
    '/events/nyedinnerjazz': { en: '/events/nyedinnerjazz', tr: '/etkinlikler/yilbasi-aksam-yemegi-ve-caz' },
  },
});
