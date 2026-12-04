import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: '/rooms/couchette', destination: '/our-rooms/couchette-room/', permanent: true },
      { source: '/rooms/edwardian', destination: '/our-rooms/edwardian-room/', permanent: true },
      { source: '/rooms/heritage', destination: '/our-rooms/heritage-room/', permanent: true },
      { source: '/rooms/victorian', destination: '/our-rooms/victorian-room/', permanent: true },
      { source: '/rails-restaurant', destination: '/restaurants-and-bars/kings-cross-restaurant/', permanent: true },
      { source: '/rails-little-bar', destination: '/restaurants-and-bars/little-bar/', permanent: true },
      { source: '/gnh-bar', destination: '/restaurants-and-bars/gnh-bar/', permanent: true },
      { source: '/meetings-and-events', destination: '/meetings-and-private-events/', permanent: true },
      { source: '/contact', destination: '/contact-us/', permanent: true },
      { source: '/faqs', destination: '/frequently-asked-questions/', permanent: true },
      { source: '/privacy-policy', destination: '/privacy-notice/', permanent: true },
      {
        source: '/offers/kaya-club-rewards-black-friday',
        destination: '/special-offers/',
        permanent: true,
      },
      {
        source: '/tr/teklifler/kaya-club-black-friday-kampanyasi',
        destination: '/tr/teklifler/',
        permanent: true,
      },
      { source: '/blogs/:slug', destination: '/blogs-en/:slug/', permanent: true },
      { source: '/whats-on/jazz-wednesdays', destination: '/events/gnhbar-jazz/', permanent: true },
      { source: '/whats-on/rails-afternoon-tea', destination: '/events/rails-afternoon-tea/', permanent: true },
      { source: '/whats-on/saturday-dj', destination: '/events/friday-dj-nights/', permanent: true },
      { source: '/whats-on/day-use', destination: '/events/day-use-rates/', permanent: true },
      {
        source: '/modern-slavery-statement',
        destination: '/modern-slavery-act-statement/',
        permanent: true,
      },
      { source: '/offers/christmas-day-at-gnh', destination: '/events/christmas-day-at-gnh/', permanent: true },
      { source: '/tr/restoranlar-ve-barlar/kaya-gnh-bar', destination: '/tr/restoranlar-ve-barlar/gnh-bar/', permanent: true },
      { source: '/tr/author/dogushan', destination: '/tr/', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'kayagnhlondon.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.kayagnhlondon.com',
        pathname: '/**',
      },
    ],
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
