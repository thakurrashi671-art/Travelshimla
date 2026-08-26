import React, { useEffect, useState } from "react";
import { Check, ChevronDown, Cookie, Settings2, X } from "lucide-react";
import { Link } from "wouter";
import {
  COOKIE_PREFERENCES_EVENT,
  defaultCookiePreferences,
  getStoredCookieConsent,
  saveCookieConsent,
  type CookiePreferences,
} from "@/lib/cookieConsent";

type ConsentView = "summary" | "preferences";

const preferenceOptions: Array<{
  key: keyof Omit<CookiePreferences, "essential">;
  label: string;
  description: string;
}> = [
  { key: "analytics", label: "Analytics", description: "Help us understand which pages and features are useful." },
  { key: "marketing", label: "Marketing", description: "Support relevant travel offers and campaign measurement." },
  { key: "functional", label: "Functional", description: "Remember helpful non-essential settings and enhanced features." },
];

export function CookieConsent() {
  const [storedConsent, setStoredConsent] = useState(() => getStoredCookieConsent());
  const [view, setView] = useState<ConsentView>("summary");
  const [preferences, setPreferences] = useState<CookiePreferences>(
    () => getStoredCookieConsent()?.preferences ?? defaultCookiePreferences,
  );

  useEffect(() => {
    const showPreferences = () => {
      const savedPreferences = getStoredCookieConsent()?.preferences ?? defaultCookiePreferences;
      setPreferences(savedPreferences);
      setStoredConsent(null);
      setView("preferences");
    };
    window.addEventListener(COOKIE_PREFERENCES_EVENT, showPreferences);
    return () => window.removeEventListener(COOKIE_PREFERENCES_EVENT, showPreferences);
  }, []);

  const persistChoices = (nextPreferences: CookiePreferences) => {
    saveCookieConsent(nextPreferences);
    setPreferences(nextPreferences);
    setStoredConsent({ version: 1, updatedAt: new Date().toISOString(), preferences: nextPreferences });
  };

  const acceptAll = () => persistChoices({ essential: true, analytics: true, marketing: true, functional: true });
  const rejectNonEssential = () => persistChoices(defaultCookiePreferences);

  if (storedConsent) return null;

  return (
    <aside
      className="cookie-consent-enter fixed inset-x-3 bottom-3 z-[100] mx-auto max-h-[min(34rem,calc(100dvh-6rem))] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-emerald-950/15 bg-white p-4 text-slate-900 shadow-2xl sm:bottom-5 sm:max-h-[32rem] sm:p-5 dark:bg-slate-950 dark:text-white"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100" aria-hidden="true">
          <Cookie className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Your privacy choices</p>
              <h2 id="cookie-consent-title" className="mt-0.5 font-serif text-xl font-bold">Cookies at Travel Shimla</h2>
            </div>
            {view === "preferences" && (
              <button type="button" onClick={() => setView("summary")} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:hover:bg-white/10 dark:hover:text-white" aria-label="Close cookie preference details">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {view === "summary" ? (
            <>
              <p id="cookie-consent-description" className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                We use essential cookies to keep Travel Shimla working and optional cookies to improve your experience. You can accept all cookies, reject non-essential cookies, or choose categories.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link href="/privacy-policy" className="font-medium text-emerald-800 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-200">Privacy Policy</Link>
                <Link href="/cookie-policy" className="font-medium text-emerald-800 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-200">Cookie Policy</Link>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <button type="button" onClick={acceptAll} className="rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">Accept All</button>
                <button type="button" onClick={rejectNonEssential} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:border-white/25 dark:text-white dark:hover:bg-white/10">Reject Non-Essential</button>
                <button type="button" onClick={() => setView("preferences")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-800 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:border-emerald-300 dark:text-emerald-200 dark:hover:bg-emerald-950/40"><Settings2 className="h-4 w-4" />Cookie Preferences</button>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <p id="cookie-consent-description" className="text-sm leading-6 text-slate-600 dark:text-slate-300">Essential cookies remain enabled because they support core website functions. Choose optional categories below and save your selection.</p>
              <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-white/10 dark:border-white/15">
                <div className="flex items-center justify-between gap-4 p-3.5">
                  <div><p className="font-semibold">Essential</p><p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">Required for security, navigation, and core site functionality.</p></div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100"><Check className="h-3.5 w-3.5" />Always on</span>
                </div>
                {preferenceOptions.map(option => (
                  <label key={option.key} className="flex cursor-pointer items-center justify-between gap-4 p-3.5">
                    <span><span className="block font-semibold">{option.label}</span><span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-300">{option.description}</span></span>
                    <input type="checkbox" className="h-5 w-5 shrink-0 accent-emerald-700" checked={preferences[option.key]} onChange={event => setPreferences(current => ({ ...current, [option.key]: event.target.checked }))} aria-label={`${option.label} cookies`} />
                  </label>
                ))}
              </div>
              <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={rejectNonEssential} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:border-white/25 dark:hover:bg-white/10">Reject Non-Essential</button>
                <button type="button" onClick={() => persistChoices(preferences)} className="rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">Save Preferences</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
