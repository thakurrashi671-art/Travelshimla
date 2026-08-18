import { describe, expect, it } from "vitest";
import { buildEmailOpenId, normalizeEmailAuthInput } from "./db";

describe("email account creation helpers", () => {
  it("normalizes email and formatted phone values before duplicate checks and storage", () => {
    expect(normalizeEmailAuthInput("  Visitor@Example.COM ", "+91 98765 43210")).toEqual({
      email: "visitor@example.com",
      phone: "919876543210",
    });
  });

  it("creates a compact unique user identifier for the longest accepted email", () => {
    const longEmail = `${"traveler".repeat(38)}@example.com`;
    const first = buildEmailOpenId(longEmail);
    const second = buildEmailOpenId(longEmail);

    expect(first).toMatch(/^email_[a-f0-9]{48}$/);
    expect(first.length).toBeLessThanOrEqual(64);
    expect(first).not.toBe(second);
  });
});
