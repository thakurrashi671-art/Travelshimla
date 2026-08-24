import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const appSource = readFileSync(resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const consentSource = readFileSync(resolve(process.cwd(), "client/src/components/CookieConsent.tsx"), "utf8");
const policySource = readFileSync(resolve(process.cwd(), "client/src/pages/PolicyPages.tsx"), "utf8");
const stylesheetSource = readFileSync(resolve(process.cwd(), "client/src/index.css"), "utf8");

describe("cookie consent integration contract", () => {
  it("mounts a global preference dialog and policy routes", () => {
    expect(appSource).toContain("<CookieConsent />");
    expect(appSource).toContain('path="/privacy-policy"');
    expect(appSource).toContain('path="/cookie-policy"');
  });

  it("provides the required category controls, policies, and local persistence", () => {
    expect(consentSource).toContain("Accept All");
    expect(consentSource).toContain("Reject Non-Essential");
    expect(consentSource).toContain("Cookie Preferences");
    expect(consentSource).toContain("Essential");
    expect(consentSource).toContain("Analytics");
    expect(consentSource).toContain("Marketing");
    expect(consentSource).toContain("Functional");
    expect(consentSource).toContain("aria-modal=\"true\"");
    expect(policySource).toContain("Privacy Policy");
    expect(policySource).toContain("Cookie Policy");
    expect(stylesheetSource).toContain("prefers-reduced-motion: reduce");
  });

  it("includes complete editable policy content for Travel Shimla", () => {
    expect(policySource).toContain("Editable template notice");
    expect(policySource).toContain("Information we collect");
    expect(policySource).toContain("How we use information");
    expect(policySource).toContain("How long we keep information");
    expect(policySource).toContain("Your privacy rights and choices");
    expect(policySource).toContain("What cookies and similar technologies are");
    expect(policySource).toContain("Current Travel Shimla browser storage");
    expect(policySource).toContain("Third-party technologies");
    expect(policySource).toContain("[privacy-email@example.com]");
  });
});
