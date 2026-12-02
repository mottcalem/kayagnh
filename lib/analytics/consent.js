export const CONSENT_STORAGE_KEY = 'kaya:cookie-consent';
export const CONSENT_VERSION = 1;
export const CONSENT_CHANGED_EVENT = 'kaya:consent-changed';
export const OPEN_PRIVACY_SETTINGS_EVENT = 'kaya:open-privacy-settings';

const EMPTY_CONSENT = Object.freeze({
  version: CONSENT_VERSION,
  necessary: true,
  analytics: false,
  marketing: false,
  decided: false,
  updatedAt: null,
});

function isBrowser() {
  return typeof window !== 'undefined';
}

function normaliseConsent(value) {
  if (!value || value.version !== CONSENT_VERSION) return null;

  return {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: value.analytics === true,
    marketing: value.marketing === true,
    decided: value.decided === true,
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : null,
  };
}

export function getConsent() {
  if (!isBrowser()) return { ...EMPTY_CONSENT };

  try {
    return normaliseConsent(JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY))) || {
      ...EMPTY_CONSENT,
    };
  } catch {
    return { ...EMPTY_CONSENT };
  }
}

export function saveConsent(categories) {
  if (!isBrowser()) return { ...EMPTY_CONSENT };

  const consent = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: categories.analytics === true,
    marketing: categories.marketing === true,
    decided: true,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // The current tab still receives the event when storage is unavailable.
  }

  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: consent }));
  return consent;
}

export function openPrivacySettings() {
  if (isBrowser()) window.dispatchEvent(new Event(OPEN_PRIVACY_SETTINGS_EVENT));
}

export function subscribeToConsent(callback) {
  if (!isBrowser()) return () => {};

  const onConsentChange = (event) => callback(event.detail || getConsent());
  const onStorage = (event) => {
    if (event.key === CONSENT_STORAGE_KEY) callback(getConsent());
  };

  window.addEventListener(CONSENT_CHANGED_EVENT, onConsentChange);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, onConsentChange);
    window.removeEventListener('storage', onStorage);
  };
}
