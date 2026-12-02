import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import EnquirySection from '@/components/EnquirySection';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const isTr = (await getLocale()) === 'tr';
  return getRouteMetadata({
    locale: isTr ? 'tr' : 'en',
    routeKey: 'meetings-enquiry',
    title: isTr ? 'Toplantı ve Etkinlik Talebi' : 'Meetings & Events Enquiry',
    description: isTr
      ? "King's Cross ile St Pancras International'daki Eurostar terminalinin yanında toplantı, özel yemek ve etkinlikler için talebinizi iletin."
      : "Enquire about meetings, private dining and private events at Kaya Great Northern Hotel beside King's Cross and St Pancras.",
  });
}

export default async function MeetingsEnquiryPage() {
  const isTr = (await getLocale()) === 'tr';
  return (
    <EnquirySection
      className="enquiry-section--page"
      tag={isTr ? 'Toplantılar ve Etkinlikler' : 'Meetings & Events'}
      title={isTr ? 'Talep gönderin' : 'Make an enquiry'}
      ariaLabel={isTr ? 'Toplantı ve etkinlik talebi' : undefined}
    >
      <p>
        {isTr
          ? 'Etkinliğinizin tarihini, konuk sayısını ve nasıl bir organizasyon planladığınızı paylaşın; etkinlik ekibimiz müsaitlik, menü ve fiyat bilgileriyle size dönüş yapsın.'
          : 'Tell us about your event — the date, guest numbers and the kind of occasion — and our events team will come back to you with availability, menus and pricing.'}
      </p>
      <p>
        {isTr ? 'Önce alanları görmek ister misiniz? The Carriage, The Lounge, The Mezzanine ve ' : 'Prefer to see the spaces first? Browse '}
        <Link href="/meetings-and-events">{isTr ? 'Toplantılar ve Etkinlikler' : 'Meetings & Events'}</Link>
        {isTr ? ' kapsamındaki ' : ' for The Carriage, the Lounge, the Mezzanine and '}
        <Link href="/rails-restaurant">RAILS Restaurant</Link>{isTr ? ' seçeneklerini inceleyebilirsiniz.' : '.'}
      </p>
    </EnquirySection>
  );
}
