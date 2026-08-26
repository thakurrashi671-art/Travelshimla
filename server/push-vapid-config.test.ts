import { describe, expect, it } from "vitest";

const looksLikeBase64Url = (value: string) => /^[A-Za-z0-9_-]+$/.test(value);

describe("browser push VAPID configuration", () => {
  it("requires VAPID configuration before push delivery can be enabled", () => {
    const publicKey = process.env.VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT;

    if (!publicKey && !privateKey && !subject) {
      expect({ publicKey, privateKey, subject }).toEqual({
        publicKey: undefined,
        privateKey: undefined,
        subject: undefined,
      });
      return;
    }

    expect(publicKey).toBeTruthy();
    expect(privateKey).toBeTruthy();
    expect(subject).toMatch(/^(https:\/\/|mailto:)/);
    expect(looksLikeBase64Url(publicKey!)).toBe(true);
    expect(looksLikeBase64Url(privateKey!)).toBe(true);
  });
});
