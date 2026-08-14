import { afterEach, describe, expect, it } from "vitest";
import { clearPhoneOtpStateForTests, normalizeOtpPhone, otpPhoneLookupVariants, requestPhoneOtp, verifyPhoneOtp } from "./phone-otp";

const originalNodeEnv = process.env.NODE_ENV;
const originalAuthKey = process.env.MSG91_AUTH_KEY;
const originalTemplateId = process.env.MSG91_OTP_TEMPLATE_ID;

afterEach(() => {
  clearPhoneOtpStateForTests();
  process.env.NODE_ENV = originalNodeEnv;
  process.env.MSG91_AUTH_KEY = originalAuthKey;
  process.env.MSG91_OTP_TEMPLATE_ID = originalTemplateId;
});

describe("development-safe phone OTP", () => {
  it("normalizes Indian local mobile numbers for OTP delivery", () => {
    expect(normalizeOtpPhone("98765 43210")).toBe("919876543210");
    expect(otpPhoneLookupVariants("+91 98765 43210")).toContain("9876543210");
    expect(otpPhoneLookupVariants("+91 98765 43210")).toContain("919876543210");
  });

  it("issues a development-only code that can be verified once", async () => {
    process.env.NODE_ENV = "development";
    delete process.env.MSG91_AUTH_KEY;
    delete process.env.MSG91_OTP_TEMPLATE_ID;

    const result = await requestPhoneOtp("9876543210");
    expect(result.delivery).toBe("development");
    expect(result.developmentCode).toMatch(/^\d{6}$/);
    await expect(verifyPhoneOtp("9876543210", result.developmentCode!)).resolves.toBe(true);
    await expect(verifyPhoneOtp("9876543210", result.developmentCode!)).resolves.toBe(false);
  });

  it("does not create an OTP fallback in production without MSG91 credentials", async () => {
    process.env.NODE_ENV = "production";
    delete process.env.MSG91_AUTH_KEY;
    delete process.env.MSG91_OTP_TEMPLATE_ID;

    await expect(requestPhoneOtp("9876543210")).rejects.toThrow(/not configured/i);
  });
});
