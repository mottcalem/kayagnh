import { getLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import BookingWidget from '@/components/BookingWidget';
import RevealInit from '@/components/RevealInit';
import ConsentManager from '@/components/analytics/ConsentManager';
import ConsentAwareAnalytics from '@/components/analytics/ConsentAwareAnalytics';

export default async function SiteShell({ children }) {
  const locale = await getLocale();
  return (
    <>
      <Preloader />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <BookingWidget />
      <RevealInit />
      <ConsentAwareAnalytics />
      <ConsentManager
        locale={locale}
        privacyPolicyHref={locale === 'tr' ? '/tr/gizlilik-bildirimi/' : '/privacy-notice/'}
      />
    </>
  );
}
