'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  getConsent,
  OPEN_PRIVACY_SETTINGS_EVENT,
  openPrivacySettings,
  saveConsent,
  subscribeToConsent,
} from '@/lib/analytics/consent';
import styles from './ConsentManager.module.css';

const COPY = {
  en: {
    bannerTitle: 'Your privacy choices',
    bannerCopy:
      'We use necessary cookies to run this website. With your permission, we also use analytics cookies to understand visits and marketing cookies to measure campaigns.',
    privacy: 'Privacy notice',
    accept: 'Accept all',
    reject: 'Reject all',
    customise: 'Manage choices',
    settingsTitle: 'Privacy settings',
    settingsCopy: 'Choose which optional technologies we may use. You can change these choices at any time.',
    necessary: 'Necessary',
    necessaryCopy: 'Required for core website functions and to remember your privacy choices.',
    alwaysOn: 'Always on',
    analytics: 'Analytics',
    analyticsCopy: 'Helps us understand anonymous website usage through Google Analytics 4.',
    marketing: 'Marketing',
    marketingCopy: 'Helps us measure advertising performance through Meta Pixel.',
    save: 'Save choices',
    close: 'Close privacy settings',
  },
  tr: {
    bannerTitle: 'Gizlilik tercihleriniz',
    bannerCopy:
      'Bu internet sitesini çalıştırmak için gerekli çerezleri kullanıyoruz. İzninizle, ziyaretleri anlamak için analiz ve kampanyaları ölçmek için pazarlama çerezleri de kullanırız.',
    privacy: 'Gizlilik bildirimi',
    accept: 'Tümünü kabul et',
    reject: 'Tümünü reddet',
    customise: 'Tercihleri yönet',
    settingsTitle: 'Gizlilik ayarları',
    settingsCopy: 'Kullanabileceğimiz isteğe bağlı teknolojileri seçin. Tercihlerinizi istediğiniz zaman değiştirebilirsiniz.',
    necessary: 'Gerekli',
    necessaryCopy: 'Sitenin temel işlevleri ve gizlilik tercihlerinizi hatırlamak için gereklidir.',
    alwaysOn: 'Her zaman açık',
    analytics: 'Analiz',
    analyticsCopy: 'Google Analytics 4 ile anonim site kullanımını anlamamıza yardımcı olur.',
    marketing: 'Pazarlama',
    marketingCopy: 'Meta Pixel ile reklam performansını ölçmemize yardımcı olur.',
    save: 'Tercihleri kaydet',
    close: 'Gizlilik ayarlarını kapat',
  },
};

function resolveLanguage(locale) {
  const value =
    locale ||
    (typeof document !== 'undefined' && document.documentElement.lang) ||
    'en';
  return String(value).toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

export default function ConsentManager({ locale, privacyPolicyHref = '/privacy-policy' }) {
  const [consent, setConsent] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const titleId = useId();
  const copy = COPY[resolveLanguage(locale)];

  useEffect(() => {
    const stored = getConsent();
    setConsent(stored);
    setDraft({ analytics: stored.analytics, marketing: stored.marketing });

    const openSettings = () => {
      const current = getConsent();
      previousFocusRef.current = document.activeElement;
      setDraft({ analytics: current.analytics, marketing: current.marketing });
      setSettingsOpen(true);
    };

    window.addEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings);
    const unsubscribe = subscribeToConsent((next) => {
      setConsent(next);
      setDraft({ analytics: next.analytics, marketing: next.marketing });
    });

    return () => {
      window.removeEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!settingsOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && consent?.decided) setSettingsOpen(false);
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [consent?.decided, settingsOpen]);

  const commit = (categories) => {
    const next = saveConsent(categories);
    setConsent(next);
    setDraft({ analytics: next.analytics, marketing: next.marketing });
    setSettingsOpen(false);
  };

  const openSettings = () => {
    previousFocusRef.current = document.activeElement;
    setDraft({
      analytics: consent?.analytics === true,
      marketing: consent?.marketing === true,
    });
    setSettingsOpen(true);
  };

  if (!consent) return null;

  return (
    <>
      {!consent.decided && !settingsOpen && (
        <section className={styles.banner} aria-labelledby={`${titleId}-banner`}>
          <h2 className={styles.title} id={`${titleId}-banner`}>{copy.bannerTitle}</h2>
          <p className={styles.copy}>
            {copy.bannerCopy}{' '}
            <a className={styles.link} href={privacyPolicyHref}>{copy.privacy}</a>.
          </p>
          <div className={styles.actions}>
            <button className={styles.button} type="button" onClick={() => commit({ analytics: true, marketing: true })}>
              {copy.accept}
            </button>
            <button className={styles.buttonSecondary} type="button" onClick={() => commit({ analytics: false, marketing: false })}>
              {copy.reject}
            </button>
            <button className={styles.buttonSecondary} type="button" onClick={openSettings}>
              {copy.customise}
            </button>
          </div>
        </section>
      )}

      {settingsOpen && (
        <div className={styles.backdrop}>
          <section
            ref={dialogRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
          >
            {consent.decided && (
              <button className={styles.close} type="button" aria-label={copy.close} onClick={() => setSettingsOpen(false)}>
                ×
              </button>
            )}
            <h2 className={styles.title} id={titleId}>{copy.settingsTitle}</h2>
            <p className={styles.copy}>{copy.settingsCopy}</p>

            <div className={styles.category}>
              <h3 className={styles.categoryTitle}>{copy.necessary}</h3>
              <span className={styles.alwaysOn}>{copy.alwaysOn}</span>
              <p className={styles.categoryCopy}>{copy.necessaryCopy}</p>
            </div>
            <div className={styles.category}>
              <h3 className={styles.categoryTitle}>{copy.analytics}</h3>
              <button
                className={styles.toggle}
                type="button"
                role="switch"
                aria-checked={draft.analytics}
                aria-label={copy.analytics}
                onClick={() => setDraft((value) => ({ ...value, analytics: !value.analytics }))}
              />
              <p className={styles.categoryCopy}>{copy.analyticsCopy}</p>
            </div>
            <div className={styles.category}>
              <h3 className={styles.categoryTitle}>{copy.marketing}</h3>
              <button
                className={styles.toggle}
                type="button"
                role="switch"
                aria-checked={draft.marketing}
                aria-label={copy.marketing}
                onClick={() => setDraft((value) => ({ ...value, marketing: !value.marketing }))}
              />
              <p className={styles.categoryCopy}>{copy.marketingCopy}</p>
            </div>

            <div className={styles.actions}>
              <button className={styles.button} type="button" onClick={() => commit(draft)}>{copy.save}</button>
              <button className={styles.buttonSecondary} type="button" onClick={() => commit({ analytics: true, marketing: true })}>
                {copy.accept}
              </button>
              <button className={styles.buttonSecondary} type="button" onClick={() => commit({ analytics: false, marketing: false })}>
                {copy.reject}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export function PrivacySettingsButton({ children, className, locale, ...props }) {
  const language = resolveLanguage(locale);
  const label = children || (language === 'tr' ? 'Gizlilik ayarları' : 'Privacy settings');

  return (
    <button {...props} className={className} type="button" onClick={openPrivacySettings}>
      {label}
    </button>
  );
}
