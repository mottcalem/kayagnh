import RoomDetail from '@/components/RoomDetail';
import { getRoom } from '@/lib/rooms';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const room = getRoom('edwardian', locale);
  return getRouteMetadata({ locale, routeKey: 'room-edwardian', title: room.metaTitle, description: room.metaDescription });
}

export default async function EdwardianRoomPage({ params }) {
  const { locale } = await params;
  return <RoomDetail room={getRoom('edwardian', locale)} locale={locale} />;
}
