import '../globals.css';
import { hasLocale } from 'next-intl';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isTr = locale === 'tr';
  return {
    title: {
      default: isTr
        ? 'Kaya Great Northern Hotel | King’s Cross, Londra'
        : "Kaya Great Northern Hotel | Since 1854 — King's Cross, London",
      template: '%s | Kaya Great Northern Hotel',
    },
    description: isTr
      ? 'King’s Cross ve St. Pancras’ın kalbinde, Eurostar’a kolay erişim sunan seçkin butik otel. 1854’ten bu yana Londra’da.'
      : "Kaya Great Northern Hotel, an exquisite boutique hotel in King's Cross St Pancras, moments from Eurostar. Since 1854.",
    metadataBase: new URL('https://kayagnhlondon.com'),
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'l5xj_641MpY-GnP16m06Yl7UrEe_nT0CPHEUMoc1Q04',
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const isTr = locale === 'tr';
  const hotelSchema = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': 'https://kayagnhlondon.com/#hotel',
    name: 'Kaya Great Northern Hotel',
    url: isTr ? 'https://kayagnhlondon.com/tr/' : 'https://kayagnhlondon.com/',
    description: isTr
      ? 'King’s Cross ve St. Pancras’ın kalbinde, Eurostar’a kolay erişim sunan seçkin butik otel.'
      : "A boutique hotel in King's Cross St Pancras, moments from Eurostar.",
    image: 'https://kayagnhlondon.com/img/basic/gnh-hero-exterior-1600_3.webp',
    telephone: '+44 20 3388 0800',
    address: {
      '@type': 'PostalAddress',
      streetAddress: "King's Cross St Pancras Station, Pancras Road",
      addressLocality: 'London',
      postalCode: 'N1C 4TB',
      addressCountry: 'GB',
    },
    availableLanguage: ['en-GB', 'tr'],
    potentialAction: {
      '@type': 'ReserveAction',
      target: 'https://book.kayagnhlondon.com/bv3/search',
    },
  };

  return (
    <html lang={isTr ? 'tr' : 'en-GB'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600;700&family=Cinzel:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema).replace(/</g, '\\u003c') }}
        />
      </head>
      <body suppressHydrationWarning>
        <NextIntlClientProvider>
          <SiteShell>{children}</SiteShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
