export type CookiePreferences = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
};

export type StoredCookieConsent = {
  version: 1;
  updatedAt: string;
  preferences: CookiePreferences;
};

export const COOKIE_CONSENT_STORAGE_KEY = "travel-shimla.cookie-consent.v1";
export const COOKIE_PREFERENCES_EVENT = "travel-shimla:open-cookie-preferences";

export const defaultCookiePreferences: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
  functional: false,
};

export function getStoredCookieConsent(): StoredCookieConsent | null {
  if (typeof window === "undefined") return null;

  try {
    const rawConsent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!rawConsent) return null;
    const parsedConsent = JSON.parse(rawConsent) as Partial<StoredCookieConsent>;
    if (parsedConsent.version !== 1 || !parsedConsent.preferences) return null;

    return {
      version: 1,
      updatedAt: typeof parsedConsent.updatedAt === "string" ? parsedConsent.updatedAt : new Date().toISOString(),
      preferences: {
        essential: true,
        analytics: Boolean(parsedConsent.preferences.analytics),
        marketing: Boolean(parsedConsent.preferences.marketing),
        functional: Boolean(parsedConsent.preferences.functional),
      },
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(preferences: CookiePreferences): StoredCookieConsent {
  const consent: StoredCookieConsent = {
    version: 1,
    updatedAt: new Date().toISOString(),
    preferences: { ...preferences, essential: true },
  };
  window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(consent));
  return consent;
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT));
  }
}
