'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE } from '@/lib/site';
import { getPathname, Link } from '@/i18n/navigation';
import { getLocalizedPath } from '@/lib/route-manifest';

export default function Navbar() {
  const locale = useLocale();
  const t = useTranslations('Nav');
  const common = useTranslations('Common');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const switchLocale = (nextLocale) => {
    if (nextLocale === locale) return;
    window.location.assign(getLocalizedPath(pathname, nextLocale));
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar" role="navigation" aria-label="Main navigation">
        <div className="nav-container">
          <Link href="/" className="nav-logo" aria-label="Kaya GNH Home">
            <img src="/img/basic/logo.webp" alt="Kaya GNH" className="nav-logo-img" width={140} height={44} />
            <img src="/img/basic/logo-sticky.webp" alt="Kaya GNH" className="nav-logo-sticky" />
          </Link>
          <div className="nav-right">
            <button
              className="nav-toggle"
              id="navToggle"
              aria-label={common('menu')}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <span className="hamburger-text">{common('menu')}</span>
              <span className="hamburger-icon">
                <span className="hamburger-line" />
                <span className="hamburger-line" />
                <span className="hamburger-line" />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`menu-overlay${menuOpen ? ' active' : ''}`} id="menuOverlay" aria-hidden={!menuOpen}>
        <div className="menu-overlay-bg" onClick={() => setMenuOpen(false)} />
        <div className="menu-overlay-content">
          <div className="menu-header">
            <button className="menu-close-btn" aria-label={`${common('close')} ${common('menu')}`} onClick={() => setMenuOpen(false)}>
              <span className="close-line" />
              <span className="close-line" />
            </button>
          </div>
          <nav className="menu-nav" aria-label="Full screen navigation">
            <ul className="menu-list">
              {NAV_LINKS.map((link) => {
                const localizedHref = !link.target ? `${getPathname({ href: link.href, locale }).replace(/\/$/, '')}/` : link.href;
                const normalizedCurrent = pathname === '/' ? '/' : `${pathname.replace(/\/$/, '')}/`;
                const active = !link.target && (
                  localizedHref === normalizedCurrent
                  || (localizedHref !== '/' && normalizedCurrent.startsWith(localizedHref))
                );
                return (
                  <li className="menu-item" key={link.key}>
                    <Link
                      target={link.target}
                      rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                      href={link.href}
                      className={`menu-link${active ? ' active' : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="menu-lang">
            <span className="menu-lang-label">{common('language')}:</span>
            <div className="menu-lang-options">
              <button
                className={`menu-lang-btn${locale === 'en' ? ' active' : ''}`}
                data-lang="en"
                aria-label="English"
                type="button"
                onClick={() => switchLocale('en')}
              >
                <img className="lang-flag" src="/img/flags/gb.svg" alt="" aria-hidden="true" />
                <span className="lang-name">English</span>
              </button>
              <button
                className={`menu-lang-btn${locale === 'tr' ? ' active' : ''}`}
                data-lang="tr"
                aria-label="Türkçe"
                type="button"
                onClick={() => switchLocale('tr')}
              >
                <svg className="lang-flag" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
                  <rect width="60" height="40" fill="#E30A17" />
                  <circle cx="23" cy="20" r="10" fill="#fff" />
                  <circle cx="26" cy="20" r="8" fill="#E30A17" />
                  <path fill="#fff" d="m35 14.5 1.3 4 4.2.1-3.4 2.4 1.2 4-3.3-2.5-3.4 2.5 1.3-4-3.4-2.4 4.2-.1z" />
                </svg>
                <span className="lang-name">Türkçe</span>
              </button>
            </div>
          </div>
          <div className="menu-footer">
            <div className="menu-contact">
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <span className="menu-contact-sep">|</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
