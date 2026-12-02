'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getConsent, subscribeToConsent } from '@/lib/analytics/consent';

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-01CWRKBKBW';
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1557834728433389';

let gaLoadPromise;
let metaLoadPromise;

function loadGoogleAnalytics() {
  if (gaLoadPromise) return gaLoadPromise;

  gaLoadPromise = new Promise((resolve, reject) => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };

    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('set', 'linker', {
      domains: ['kayagnhlondon.com', 'book.kayagnhlondon.com'],
      decorate_forms: true,
      accept_incoming: true,
    });
    window.gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const existing = document.querySelector(`script[data-kaya-ga="${GA_MEASUREMENT_ID}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    script.dataset.kayaGa = GA_MEASUREMENT_ID;
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    }, { once: true });
    script.addEventListener('error', reject, { once: true });
    document.head.appendChild(script);
  }).catch((error) => {
    gaLoadPromise = undefined;
    throw error;
  });

  return gaLoadPromise;
}

function loadMetaPixel() {
  if (metaLoadPromise) return metaLoadPromise;

  metaLoadPromise = new Promise((resolve, reject) => {
    if (!window.fbq) {
      const fbq = function fbq() {
        fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
      };
      fbq.push = fbq;
      fbq.loaded = false;
      fbq.version = '2.0';
      fbq.queue = [];
      window.fbq = fbq;
      window._fbq = fbq;
    }

    window.fbq('consent', 'grant');
    window.fbq('init', META_PIXEL_ID);

    const existing = document.querySelector(`script[data-kaya-meta="${META_PIXEL_ID}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.dataset.kayaMeta = META_PIXEL_ID;
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      window.fbq.loaded = true;
      resolve();
    }, { once: true });
    script.addEventListener('error', reject, { once: true });
    document.head.appendChild(script);
  }).catch((error) => {
    metaLoadPromise = undefined;
    throw error;
  });

  return metaLoadPromise;
}

function setGoogleConsent(granted) {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = !granted;
  window.gtag?.('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  });
}

function setMetaConsent(granted) {
  window.fbq?.('consent', granted ? 'grant' : 'revoke');
}

function clearOptionalCookies(prefixes) {
  const hostname = window.location.hostname;
  const domains = ['', hostname, `.${hostname}`];
  document.cookie.split(';').forEach((entry) => {
    const name = entry.split('=')[0].trim();
    if (!prefixes.some((prefix) => name.startsWith(prefix))) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}`;
    });
  });
}

export default function ConsentAwareAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState(null);
  const lastGaPath = useRef(null);
  const lastMetaPath = useRef(null);

  useEffect(() => {
    setConsent(getConsent());
    return subscribeToConsent(setConsent);
  }, []);

  useEffect(() => {
    if (!consent) return undefined;
    let active = true;

    if (!consent.analytics) {
      setGoogleConsent(false);
      clearOptionalCookies(['_ga']);
      lastGaPath.current = null;
      return undefined;
    }

    setGoogleConsent(true);
    loadGoogleAnalytics()
      .then(() => {
        if (!active || lastGaPath.current === pathname) return;
        setGoogleConsent(true);
        window.gtag('event', 'page_view', {
          page_path: pathname,
          page_location: `${window.location.origin}${pathname}`,
          page_title: document.title,
        });
        lastGaPath.current = pathname;
      })
      .catch(() => {
        // A later route or consent update will retry a failed network load.
      });

    return () => {
      active = false;
    };
  }, [consent, pathname]);

  useEffect(() => {
    if (!consent) return undefined;
    let active = true;

    if (!consent.marketing) {
      setMetaConsent(false);
      clearOptionalCookies(['_fbp', '_fbc']);
      lastMetaPath.current = null;
      return undefined;
    }

    setMetaConsent(true);
    loadMetaPixel()
      .then(() => {
        if (!active || lastMetaPath.current === pathname) return;
        setMetaConsent(true);
        window.fbq('track', 'PageView');
        lastMetaPath.current = pathname;
      })
      .catch(() => {
        // A later route or consent update will retry a failed network load.
      });

    return () => {
      active = false;
    };
  }, [consent, pathname]);

  useEffect(() => {
    if (!consent) return undefined;

    const sendEvent = (name, params = {}) => {
      if (!name) return;
      if (consent.analytics && window.gtag) window.gtag('event', name, params);
      if (consent.marketing && window.fbq) {
        const standardMetaEvents = {
          reservation_outbound: 'InitiateCheckout',
          contact_click: 'Contact',
        };
        const metaEvent = standardMetaEvents[name];
        if (metaEvent) window.fbq('track', metaEvent, params);
        else window.fbq('trackCustom', name, params);
      }
    };

    const onAnalyticsEvent = (event) => {
      const { name, params = {} } = event.detail || {};
      sendEvent(name, params);
    };

    const onDocumentClick = (event) => {
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      if (link.dataset.kayaAnalyticsSkip === 'true') return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#')) return;
      if (rawHref.startsWith('tel:')) return sendEvent('contact_click', { contact_type: 'phone' });
      if (rawHref.startsWith('mailto:')) return sendEvent('contact_click', { contact_type: 'email' });

      const url = new URL(link.href, window.location.href);
      const destination = {
        destination_host: url.hostname,
        destination_path: url.pathname,
      };

      if (url.pathname.toLowerCase().endsWith('.pdf')) {
        return sendEvent('file_download', { ...destination, file_type: 'pdf' });
      }

      if (
        url.hostname === 'book.kayagnhlondon.com'
        || url.hostname === 'www.railslondon.com'
        || url.hostname.includes('designmynight.com')
      ) {
        return sendEvent('reservation_outbound', destination);
      }

      if (link.matches('.btn, .offer-link')) {
        sendEvent('campaign_cta_click', destination);
      }

      if (url.origin !== window.location.origin) sendEvent('outbound_click', destination);
    };

    window.addEventListener('kaya:analytics', onAnalyticsEvent);
    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('kaya:analytics', onAnalyticsEvent);
      document.removeEventListener('click', onDocumentClick);
    };
  }, [consent]);

  return null;
}
