import { Link } from '@/i18n/navigation';
import RoomGallery from '@/components/RoomGallery';
import BookNowButton from '@/components/BookNowButton';
import RoomEssentialsModal from '@/components/RoomEssentialsModal';
import { BookDirectSave } from '@/components/Editorial';
import { getOtherRooms } from '@/lib/rooms';

// listMeta is authored in this order for every room
const detailCopy = {
  en: {
    metaLabels: ['Bathroom', 'Occupancy', 'Bedding'],
    detail: 'Detail',
    gallery: 'gallery',
    book: 'Book This Room',
    essentials: 'Room Essentials',
    goodToKnow: 'Good to Know',
    closeEssentials: 'Close room essentials',
    roomDetails: 'Room Details',
    inDetail: 'in detail',
    explore: 'Explore More',
    otherRooms: 'Other Rooms',
    viewRoom: 'View Room →',
  },
  tr: {
    metaLabels: ['Banyo', 'Kapasite', 'Yatak'],
    detail: 'Detay',
    gallery: 'galerisi',
    book: 'Bu Odayı Rezerve Edin',
    essentials: 'Oda Olanakları',
    goodToKnow: 'Bilmeniz Gerekenler',
    closeEssentials: 'Oda olanaklarını kapat',
    roomDetails: 'Oda Detayları',
    inDetail: 'ayrıntıları',
    explore: 'Daha Fazlasını Keşfedin',
    otherRooms: 'Diğer Odalar',
    viewRoom: 'Odayı İnceleyin →',
  },
};

export default function RoomDetail({ room, locale = 'en' }) {
  const language = locale === 'tr' ? 'tr' : 'en';
  const copy = detailCopy[language];
  const otherRooms = getOtherRooms(room.slug, language);
  const facts = [
    ...room.sizes.map((size) => ({ label: size.label, values: [size.value] })),
    ...room.listMeta.map((item, index) => {
      const label = copy.metaLabels[index] || copy.detail;
      if (index === 2 && room.bedding) return { label, values: room.bedding };
      return { label, values: [item.label] };
    }),
  ];

  return (
    <>
      <section className="room-opener" id="room-opener" aria-label={`${room.title} ${copy.gallery}`}>
        <div className="room-opener-inner">
          <div className="room-opener-gallery">
            <RoomGallery
              images={room.gallery}
              alt={room.title}
              previousLabel={language === 'tr' ? 'Önceki görsel' : 'Previous image'}
              nextLabel={language === 'tr' ? 'Sonraki görsel' : 'Next image'}
            />
          </div>
          <div className="room-opener-content">
            <span className="editorial-eyebrow">{room.listCategory}</span>
            <h1>{room.title}</h1>
            <p className="room-opener-lead">{room.heroDescription}</p>
            <div className="room-opener-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <span className="room-opener-fact-label">{fact.label}</span>
                  {fact.values.map((value) => (
                    <span className="room-opener-fact-value" key={value}>{value}</span>
                  ))}
                </div>
              ))}
            </div>
            <div className="room-opener-actions">
              <BookNowButton className="btn btn-primary room-opener-book">{copy.book}</BookNowButton>
              {room.essentialsList ? (
                <RoomEssentialsModal
                  title={room.essentialsTitle}
                  items={room.essentialsList}
                  label={copy.essentials}
                  eyebrow={copy.goodToKnow}
                  closeLabel={copy.closeEssentials}
                />
              ) : null}
              <a className="editorial-link" href="#room-story">{copy.roomDetails} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section room-story" id="room-story" aria-label={room.overviewTitle}>
        <div className="container room-story-grid">
          <div className="reveal">
            <span className="editorial-eyebrow">{room.overviewTitle}</span>
            <h2>{room.title}, {copy.inDetail}</h2>
            <p className="room-story-text">{room.overviewText}</p>
          </div>
          <div className="room-story-features reveal">
            {room.features.map((feature) => (
              <div className="room-story-feature" key={feature.title}>
                <span className="room-story-feature-icon" aria-hidden="true">◆</span>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {language === 'tr' ? (
        <section className="book-direct-editorial book-direct-editorial--compact">
          <div className="container book-direct-editorial-grid">
            <div className="reveal">
              <span className="editorial-eyebrow">Kaya Club Ayrıcalıkları</span>
              <h2>Doğrudan Rezervasyonla Kazanın</h2>
              <p>En iyi fiyatımız ve konaklamanızı daha ayrıcalıklı kılan avantajlar için resmi web sitemizden rezervasyon yapın.</p>
            </div>
            <div className="book-direct-editorial-actions reveal">
              <ul>
                <li>En iyi müsait fiyat</li>
                <li>Üyelere özel %5 indirim</li>
                <li>Esnek iptal olanağı</li>
                <li>Kaya Club ödülleri</li>
              </ul>
              <div>
                <BookNowButton className="btn btn-primary">Doğrudan Rezervasyon</BookNowButton>
                <a className="editorial-link editorial-link--light" href="https://kayahotels.com/tr/kaya-club/" target="_blank" rel="noopener">
                  Kaya Club Ayrıcalıklarını Keşfedin <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : <BookDirectSave compact title="Book Direct & Save" />}

      <section className="section other-rooms" aria-label={copy.otherRooms}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{copy.explore}</span>
            <h2 className="section-title">{copy.otherRooms}</h2>
            <div className="title-ornament" />
          </div>
          <div className="other-rooms-grid reveal">
            {otherRooms.map((other) => (
              <Link key={other.slug} href={`/rooms/${other.slug}`} className="other-room-card">
                <div className="other-room-card-image">
                  <img src={other.cardImage} alt={other.title} loading="lazy" />
                </div>
                <div className="other-room-card-body">
                  <span className="other-room-card-tag">{other.cardTag}</span>
                  <h3 className="other-room-card-title">{other.title}</h3>
                  <p className="other-room-card-desc">{other.cardDesc}</p>
                  <span className="other-room-card-cta">{copy.viewRoom}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
