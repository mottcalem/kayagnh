'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';

const EXPEDIA_REVIEWS_URL =
  'https://www.expedia.com/London-Hotels-Kaya-Great-Northern-Hotel.h5921175.Hotel-Information?pwaDialog=summary-reviews-5921175';

const TESTIMONIALS = [
  {
    text: '"Excellent location. Very clean. Dressing gown, slippers, and shower gel etc. Less to carry on my trip to London."',
    author: 'Katherine',
    initial: 'K',
    date: 'November 2026',
    stars: 5,
  },
  {
    text: '"Small but clean room, helpful and personable staff, breakfast very good, bar staff professional."',
    author: 'Pauline',
    initial: 'P',
    date: 'September 2026',
    stars: 5,
  },
  {
    text: '"Lovely hotel, decor is top quality and has a very premium feel. Also location is great."',
    author: 'James',
    initial: 'J',
    date: 'September 2026',
    stars: 5,
  },
  {
    text: '"Great location, very clean."',
    author: 'Subodh',
    initial: 'S',
    date: 'September 2026',
    stars: 5,
  },
  {
    text: '"Perfect, great location, lovely hotel."',
    author: 'William',
    initial: 'W',
    date: 'August 2026',
    stars: 5,
  },
];

const TURKISH_TESTIMONIALS = [
  {
    text: '“Konumu mükemmel. Çok temiz. Bornoz, terlik, duş jeli ve ihtiyaç duyabileceğiniz her şey düşünülmüş; Londra seyahatimde daha az eşya taşımamı sağladı.”',
    author: 'Katherine',
    initial: 'K',
    date: 'Kasım 2026',
    stars: 5,
  },
  {
    text: '“Oda küçük ama temizdi; çalışanlar yardımsever ve içtendi. Kahvaltı çok iyi, bar ekibi ise son derece profesyoneldi.”',
    author: 'Pauline',
    initial: 'P',
    date: 'Eylül 2026',
    stars: 5,
  },
  {
    text: '“Çok güzel bir otel; dekorasyon son derece kaliteli ve seçkin bir his veriyor. Konumu da harika.”',
    author: 'James',
    initial: 'J',
    date: 'Eylül 2026',
    stars: 5,
  },
  {
    text: '“Harika bir konum, son derece temiz.”',
    author: 'Subodh',
    initial: 'S',
    date: 'Eylül 2026',
    stars: 5,
  },
  {
    text: '“Kusursuz; harika konumda, çok güzel bir otel.”',
    author: 'William',
    initial: 'W',
    date: 'Ağustos 2026',
    stars: 5,
  },
];

function ReviewQuote({ text, open, onToggle, moreLabel, lessLabel }) {
  const quoteRef = useRef(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote || open) return undefined;

    const measure = () => {
      setOverflows(quote.scrollHeight > quote.clientHeight + 1);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text, open]);

  return (
    <>
      <blockquote ref={quoteRef} className={`testimonial-text${open ? '' : ' is-clamped'}`}>
        {text}
      </blockquote>
      {overflows ? (
        <button type="button" className="testimonial-more" aria-expanded={open} onClick={onToggle}>
          {open ? lessLabel : moreLabel}
        </button>
      ) : null}
    </>
  );
}

export default function HomeTestimonials() {
  const locale = useLocale();
  const isTurkish = locale === 'tr';
  const testimonials = isTurkish ? TURKISH_TESTIMONIALS : TESTIMONIALS;
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);

  const updateTestimonial = useCallback((index) => {
    setExpanded(false);
    setCurrent((index + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setExpanded(false);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, [testimonials.length]);

  useEffect(() => {
    if (expanded) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return undefined;
    }

    startAutoPlay();
    const section = sectionRef.current;
    if (!section) return undefined;

    const onEnter = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    const onLeave = () => startAutoPlay();

    section.addEventListener('mouseenter', onEnter);
    section.addEventListener('mouseleave', onLeave);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      section.removeEventListener('mouseenter', onEnter);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, [expanded, startAutoPlay]);

  return (
    <section className="section testimonials" id="testimonials" aria-label={isTurkish ? 'Kaya Hotels ve misafir yorumları' : 'Kaya Hotels and guest testimonials'} ref={sectionRef}>
      <div className="testimonials-bg-pattern" />
      <div className="container">
        <div className="kaya-reviews-grid">
          <div className="kaya-brand-story reveal">
            <span className="section-tag">{isTurkish ? 'Kaya Hotels & Resorts Ailesinin Bir Parçası' : 'Part of Kaya Hotels & Resorts'}</span>
            <h2 className="section-title">
              {isTurkish ? 'Londra Mirası,' : 'London Heritage,'}
              <br />
              {isTurkish ? 'Kaya Misafirperverliği' : 'Kaya Hospitality'}
            </h2>
            <div className="title-ornament" />
            <p>
              {isTurkish
                ? 'Kaya Great Northern Hotel, Londra’nın ilk istasyon otellerinden birinin karakterini ve tarihini Kaya Hotels & Resorts’un sıcak, kişiye özel hizmet anlayışıyla buluşturuyor. King’s Cross’un kalbinde, Eurostar’a kolay erişim sunan ayrıcalıklı bir konaklama deneyimi yaratıyoruz.'
                : 'Kaya Great Northern Hotel combines the character and history of one of London’s original railway hotels with the warmth and personal service of Kaya Hotels & Resorts. Together, we create a distinctive stay in the heart of King’s Cross.'}
            </p>
            <a href="https://kayahotels.com/en" className="btn kaya-brand-cta" target="_blank" rel="noopener noreferrer">
              {isTurkish ? 'Kaya Hotels & Resorts’u Keşfedin' : 'Discover Kaya Hotels & Resorts'}
            </a>
          </div>

          <div className="guest-reviews-panel reveal">
            <div className="guest-reviews-heading">
              <span className="section-tag">{isTurkish ? 'Misafir Yorumları' : 'Guest Reviews'}</span>
              <h2 className="section-title">{isTurkish ? 'Misafirlerimiz Ne Diyor?' : 'What Our Guests Say'}</h2>
            </div>
            <div className="testimonials-slider" id="testimonialSlider">
              <div
                className="testimonial-track"
                id="testimonialTrack"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {testimonials.map((t, index) => {
                  const isOpen = expanded && current === index;

                  return (
                  <article className="testimonial-card" key={t.author}>
                    <div className="testimonial-stars" aria-label={isTurkish ? `5 üzerinden ${t.stars}` : `${t.stars} out of 5`}>
                      {'★'.repeat(t.stars)}
                      <span className="testimonial-stars-empty">{'★'.repeat(5 - t.stars)}</span>
                    </div>
                    <ReviewQuote
                      text={t.text}
                      open={isOpen}
                      moreLabel={isTurkish ? 'Devamı' : 'More'}
                      lessLabel={isTurkish ? 'Daha az' : 'Less'}
                      onToggle={() => setExpanded((open) => (current === index ? !open : true))}
                    />
                    <div className="testimonial-author">
                      <div className="author-avatar">{t.initial}</div>
                      <div>
                        <span className="author-name">{t.author}</span>
                        <span className="author-date">{t.date}</span>
                      </div>
                    </div>
                  </article>
                  );
                })}
              </div>
              <div className="testimonial-controls">
                <button
                  type="button"
                  className="testimonial-btn prev"
                  id="testPrev"
                  aria-label={isTurkish ? 'Önceki yorum' : 'Previous review'}
                  onClick={() => updateTestimonial(current - 1)}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <div className="testimonial-dots" id="testDots">
                  {testimonials.map((t, index) => (
                    <span
                      key={t.author}
                      className={`dot${current === index ? ' active' : ''}`}
                      data-index={index}
                      role="button"
                      tabIndex={0}
                      aria-label={isTurkish ? `${index + 1}. yorum` : `Review ${index + 1}`}
                      onClick={() => updateTestimonial(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') updateTestimonial(index);
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="testimonial-btn next"
                  id="testNext"
                  aria-label={isTurkish ? 'Sonraki yorum' : 'Next review'}
                  onClick={() => updateTestimonial(current + 1)}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
            <a
              className="testimonial-see-more"
              href={EXPEDIA_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isTurkish ? 'Daha Fazlasını Görün' : 'See More'}
            </a>
            <div className="review-platforms" aria-label={isTurkish ? "Kaya Great Northern Hotel'ı değerlendirin" : 'Review Kaya Great Northern Hotel'}>
              <span>{isTurkish ? 'Deneyiminizi paylaşın' : 'Share your stay'}</span>
              <a
                href="https://www.booking.com/reviews/gb/hotel/great-northern-london.en-gb.html"
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                {isTurkish ? 'Booking.com’da değerlendirin' : 'Review on Booking.com'}
              </a>
              <a
                href="https://www.expedia.com/London-Hotels-Kaya-Great-Northern-Hotel.h5921175.Hotel-Information"
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                {isTurkish ? 'Expedia’da değerlendirin' : 'Review on Expedia'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
