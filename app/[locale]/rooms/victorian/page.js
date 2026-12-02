import RoomDetail from '@/components/RoomDetail';
import { getRoom } from '@/lib/rooms';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const room = getRoom('victorian', locale);
  return getRouteMetadata({ locale, routeKey: 'room-victorian', title: room.metaTitle, description: room.metaDescription });
}

export default async function VictorianRoomPage({ params }) {
  const { locale } = await params;
  return <RoomDetail room={getRoom('victorian', locale)} locale={locale} />;
}
