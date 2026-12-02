'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

const ROOMS = [
  {
    name: 'Couchette',
    bg: '/img/rooms/couchette/Couchette-Room-1.jpg',
    href: '/rooms/couchette',
    desc: 'The perfect short-stay sleeper, with a Hypnos double bed, walk-in shower and beautifully used space.',
    size: '140 × 200 cm Hypnos bed',
    guests: '1–2 Guests',
  },
  {
    name: 'Edwardian',
    bg: '/img/basic/Edwardian-King-Room-1-1.webp',
    href: '/rooms/edwardian',
    desc: 'Tucked into the eaves, with rich walnut panelling, ingenious storage and a calm railway-carriage character.',
    size: '160 × 200 cm Hypnos bed',
    guests: '2 Guests',
  },
  {
    name: 'Heritage',
    bg: '/img/basic/Heritage-Room-3.jpg',
    href: '/rooms/heritage',
    desc: "Bespoke walnut and leather furniture, tall sash windows and views towards historic King's Cross or St Pancras stations.",
    size: '160 × 200 cm Hypnos bed',
    guests: '2 Guests',
  },
  {
    name: 'Victorian',
    bg: '/img/basic/Victorian-Room-1.webp',
    href: '/rooms/victorian',
    desc: 'Light-filled, beautifully crafted interiors with a standalone bath or an inviting double dual shower.',
    size: '200 × 200 cm Hypnos bed',
    guests: '2 Guests',
  },
];

const TURKISH_ROOMS = [
  {
    name: 'Couchette',
    bg: '/img/rooms/couchette/Couchette-Room-1.jpg',
    href: '/rooms/couchette',
    desc: 'Kısa konaklamalar için ideal; Hypnos çift kişilik yatak, duşakabin ve her alanı incelikle değerlendiren bir tasarım.',
    size: '140 × 200 cm Hypnos yatak',
    guests: '1–2 Misafir',
  },
  {
    name: 'Edwardian',
    bg: '/img/basic/Edwardian-King-Room-1-1.webp',
    href: '/rooms/edwardian',
    desc: 'Çatının altında, zengin ceviz kaplamalar, akıllı depolama çözümleri ve dingin bir vagon atmosferi.',
    size: '160 × 200 cm Hypnos yatak',
    guests: '2 Misafir',
  },
  {
    name: 'Heritage',
    bg: '/img/basic/Heritage-Room-3.jpg',
    href: '/rooms/heritage',
    desc: 'Özel tasarım ceviz ve deri mobilyalar, yüksek giyotin pencereler ve tarihî King’s Cross ya da St Pancras manzaraları.',
    size: '160 × 200 cm Hypnos yatak',
    guests: '2 Misafir',
  },
  {
    name: 'Victorian',
    bg: '/img/basic/Victorian-Room-1.webp',
    href: '/rooms/victorian',
    desc: 'Gün ışığıyla dolan, özenle tasarlanmış iç mekânlar; bağımsız küvet veya ferah çift duş seçeneği.',
    size: '200 × 200 cm Hypnos yatak',
    guests: '2 Misafir',
  },
];

export default function HomeRoomsGrid() {
  const locale = useLocale();
  const isTurkish = locale === 'tr';
  const rooms = isTurkish ? TURKISH_ROOMS : ROOMS;
  const gridRef = useRef(null);

  useEffect(() => {
    const roomItems = gridRef.current?.querySelectorAll('.room-expandable');
    if (!roomItems?.length) return undefined;

    const handlers = [];

    roomItems.forEach((item) => {
      const onClick = () => {
        if (window.innerWidth <= 1024) {
          const isExpanded = item.classList.contains('expanded');
          roomItems.forEach((r) => r.classList.remove('expanded'));
          if (!isExpanded) item.classList.add('expanded');
        }
      };

      const onMouseLeave = () => {
        if (window.innerWidth <= 1024) {
          roomItems.forEach((r) => r.classList.remove('expanded'));
        }
      };

      item.addEventListener('click', onClick);
      item.addEventListener('mouseleave', onMouseLeave);
      handlers.push({ item, onClick, onMouseLeave });
    });

    return () => {
      handlers.forEach(({ item, onClick, onMouseLeave }) => {
        item.removeEventListener('click', onClick);
        item.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  const openBooking = (e) => {
    e.preventDefault();
    document.getElementById('bookNowBtn')?.click();
  };

  return (
    <>
      <div className="rooms-expandable-grid reveal" ref={gridRef}>
        {rooms.map((room) => (
          <div className="room-expandable" key={room.name}>
            <div className="room-exp-bg" style={{ backgroundImage: `url('${room.bg}')` }} />
            <div className="room-exp-gradient" />
            <div className="room-exp-front">
              <h3 className="room-exp-name">{room.name}</h3>
            </div>
            <div className="room-exp-back">
              <h3 className="room-exp-name room-exp-name--back">{room.name}</h3>
              <p className="room-exp-desc">{room.desc}</p>
              <div className="room-exp-meta">
                <span className="room-exp-size">{room.size}</span>
                <span className="room-exp-sep">|</span>
                <span className="room-exp-guests">{room.guests}</span>
              </div>
              <div className="room-exp-actions">
                <Link href={room.href} className="btn-exp btn-exp-primary">
                  {isTurkish ? 'Detayları Keşfedin' : 'Explore More'}
                </Link>
                <button type="button" className="btn-exp btn-exp-outline rooms-book-btn" onClick={openBooking}>
                  {isTurkish ? 'Rezervasyon Yapın' : 'Book Now'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rooms-explore-cta reveal">
        <Link href="/our-rooms#ourRoomsHeading" className="btn btn-primary">
          {isTurkish ? 'Odaları Keşfedin' : 'Explore Rooms'}
        </Link>
      </div>
    </>
  );
}
