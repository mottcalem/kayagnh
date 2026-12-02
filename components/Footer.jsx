'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { FOOTER_MORE, FOOTER_QUICK, SITE } from '@/lib/site';
import { openPrivacySettings } from '@/lib/analytics/consent';

export default function Footer() {
  const locale = useLocale();
  const t = useTranslations('Footer');
  const nav = useTranslations('Nav');
  const labelFor = (link) => (link.key ? nav(link.key) : link.labels[locale]);

  return (
    <footer className="footer" id="contact" aria-label="Footer">
      <div className="footer-bg-pattern" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand reveal">
            <div className="footer-logo">
              <img src="/img/basic/logo.webp" alt="Kaya GNH" className="footer-logo-img" width={380} height={120} />
            </div>
            <p className="footer-desc">
              {t('description')}
            </p>
          </div>
          <div className="footer-links reveal">
            <h4 className="footer-heading">{t('quickLinks')}</h4>
            <ul>
              {FOOTER_QUICK.map((l) => (
                <li key={l.href + l.key}>
                  <Link target={l.target} rel={l.target === '_blank' ? 'noopener noreferrer' : undefined} href={l.href}>{labelFor(l)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links reveal">
            <h4 className="footer-heading">{t('more')}</h4>
            <ul>
              {FOOTER_MORE.map((l) => (
                <li key={l.href + (l.key || l.labels.en)}>
                  <Link
                    href={l.href}
                    target={l.target}
                    rel={l.target === '_blank' ? 'noopener noreferrer' : undefined}
                  >
                    {labelFor(l)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-newsletter reveal" id="newsletter">
            <p className="newsletter-text">{t('newsletter')}</p>
            <form
              className="newsletter-form"
              action="#"
              method="post"
              onSubmit={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('kaya:analytics', { detail: { name: 'newsletter_submit' } }));
              }}
            >
              <input type="email" className="newsletter-input" placeholder={t('emailPlaceholder')} required aria-label="Email" />
              <button type="submit" className="newsletter-btn">{t('subscribe')}</button>
            </form>
            <div className="footer-partners">
              <div className="footer-partner-item">
                <img src="/img/basic/rails.webp" alt="RAILS" width={120} height={50} loading="lazy" />
              </div>
              <div className="footer-partner-item">
                <img src="/img/basic/gnhbar.webp" alt="GNH Bar" width={120} height={50} loading="lazy" />
              </div>
              <div className="footer-partner-item">
                <img src="/img/basic/squaremeal.webp" alt="Square Meal" width={120} height={50} loading="lazy" />
              </div>
              <div className="footer-partner-item">
                <img src="/img/basic/greenkey.webp" alt="Green Key" width={120} height={50} loading="lazy" />
              </div>
              <div className="footer-partner-item">
                <img src="/img/basic/michelin.webp" alt="Michelin Guide Hotel Selection 2026" width={120} height={120} loading="lazy" />
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-address">{SITE.address}</div>
          <div className="footer-contact">
            <a href={SITE.phoneHref}>T: {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>E: {SITE.email}</a>
          </div>
        </div>
        <div className="footer-legal">
          <p>
            &copy; {new Date().getFullYear()} Kaya Great Northern Hotel. <strong>Kaya Hotels &amp; Resorts</strong>. {t('rights')}
          </p>
          <button
            type="button"
            className="footer-privacy-button"
            onClick={openPrivacySettings}
          >
            {t('privacySettings')}
          </button>
        </div>
      </div>
    </footer>
  );
}
