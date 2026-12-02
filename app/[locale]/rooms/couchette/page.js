import RoomDetail from '@/components/RoomDetail';
import { getRoom } from '@/lib/rooms';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const room = getRoom('couchette', locale);
  return getRouteMetadata({ locale, routeKey: 'room-couchette', title: room.metaTitle, description: room.metaDescription });
}

export default async function CouchetteRoomPage({ params }) {
  const { locale } = await params;
  return <RoomDetail room={getRoom('couchette', locale)} locale={locale} />;
}
