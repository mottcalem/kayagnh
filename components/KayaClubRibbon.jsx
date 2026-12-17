'use client';

import { useLocale } from 'next-intl';

export default function KayaClubRibbon() {
  const locale = useLocale();
  const isTurkish = locale === 'tr';
  const benefits = isTurkish
    ? [
        ['Rezervasyonlarda %10’a Varan Ek İndirim', 'Uygun rezervasyonlarda üyelere özel avantajlar'],
        ['SPA ve À La Carte Restoranlarda %20’ye Varan İndirim', 'Seçili hizmet ve restoranlarda üyelere özel avantajlar'],
        ['%6’ya Varan MoneyPoints', 'Harcadığınız her sterlinle puan kazanın'],
        ['Öncelikli Ayrıcalıklar', 'Erken giriş ve geç çıkış avantajı'],
      ]
    : [
        ['Up to 10% Extra Off Bookings', 'Exclusive savings on eligible bookings'],
        ['Up to 20% Off SPA & À La Carte Dining', 'Member savings on selected services and restaurants'],
        ['Earn up to 6% MoneyPoints', 'Earn points with every pound spent'],
        ['Priority Access', 'Early check-in and late check-out'],
      ];

  return (
    <section className="kaya-club-section" id="kaya-club" aria-label={isTurkish ? 'Kaya Club Ödülleri' : 'Kaya Club Rewards'}>
      <div className="kaya-club-bg-pattern" />
      <div className="container">
        <div className="kaya-club-inner reveal">
          <div className="kaya-club-image-wrap">
            <img src="/img/basic/IC-SAYFA-BEYAZ-SAYFA.webp" alt="Kaya Club" className="kaya-club-image" loading="lazy" />
          </div>
          <div className="kaya-club-content">
            <span className="editorial-eyebrow">{isTurkish ? 'Doğrudan Rezervasyon Yapın, Kazanın' : 'Book Direct & Be Rewarded'}</span>
            <div className="kaya-club-benefits">
              {benefits.map(([title, description]) => (
                <div className="kaya-club-benefit" key={title}>
                  <span className="kaya-club-benefit-icon" aria-hidden="true">◆</span>
                  <div className="kaya-club-benefit-text">
                    <h4 className="kaya-club-benefit-title">{title}</h4>
                    <p className="kaya-club-benefit-desc">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="kaya-club-actions">
          <a href={isTurkish ? 'https://kayahotels.com/tr/kaya-club' : 'https://kayahotels.com/en/kaya-club'} className="btn-kaya-club-outline" target="_blank" rel="noopener noreferrer">{isTurkish ? 'Daha Fazla Bilgi' : 'Learn More'}</a>
          <a href={isTurkish ? 'https://kayahotels.com/tr/kaya-club' : 'https://kayahotels.com/en/kaya-club'} className="btn-kaya-club" target="_blank" rel="noopener noreferrer">{isTurkish ? 'Hemen Ücretsiz Katılın' : 'Join Free Today'}</a>
        </div>
      </div>
    </section>
  );
}
