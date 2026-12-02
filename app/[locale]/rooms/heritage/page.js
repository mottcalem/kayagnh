import RoomDetail from '@/components/RoomDetail';
import { getRoom } from '@/lib/rooms';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const room = getRoom('heritage', locale);
  return getRouteMetadata({ locale, routeKey: 'room-heritage', title: room.metaTitle, description: room.metaDescription });
}

export default async function HeritageRoomPage({ params }) {
  const { locale } = await params;
  return <RoomDetail room={getRoom('heritage', locale)} locale={locale} />;
}
