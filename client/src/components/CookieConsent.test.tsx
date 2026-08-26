import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CookieConsent } from "./CookieConsent";
import { COOKIE_CONSENT_STORAGE_KEY, getStoredCookieConsent, openCookiePreferences } from "@/lib/cookieConsent";

describe("CookieConsent", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => cleanup());

  it("shows on a first visit and stores Accept All preferences", () => {
    render(<CookieConsent />);
    const dialog = screen.getByRole("dialog", { name: /cookies at travel shimla/i });
    expect(dialog).toBeTruthy();
    expect(dialog.className).toContain("max-h-[min(34rem,calc(100dvh-6rem))]");
    expect(dialog.className).toContain("overflow-y-auto");

    fireEvent.click(screen.getByRole("button", { name: "Accept All" }));

    expect(screen.queryByRole("dialog", { name: /cookies at travel shimla/i })).toBeNull();
    expect(getStoredCookieConsent()?.preferences).toEqual({ essential: true, analytics: true, marketing: true, functional: true });
  });

  it("rejects optional categories and lets users reopen granular preferences", () => {
    render(<CookieConsent />);
    fireEvent.click(screen.getByRole("button", { name: "Reject Non-Essential" }));
    expect(getStoredCookieConsent()?.preferences).toEqual({ essential: true, analytics: false, marketing: false, functional: false });

    act(() => openCookiePreferences());
    expect(screen.getByLabelText("Analytics cookies")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Functional cookies"));
    fireEvent.click(screen.getByRole("button", { name: "Save Preferences" }));
    expect(getStoredCookieConsent()?.preferences.functional).toBe(true);
  });

  it("uses a versioned local storage record", () => {
    render(<CookieConsent />);
    fireEvent.click(screen.getByRole("button", { name: "Accept All" }));
    expect(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)).toContain('"version":1');
  });
});
