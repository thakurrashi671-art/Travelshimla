import { createHash, randomInt, timingSafeEqual } from "node:crypto";

const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const resendCooldownMs = 30 * 1000;

type OtpRecord = {
  hash: string;
  expiresAt: number;
  attempts: number;
  requestedAt: number;
};

const otpRecords = new Map<string, OtpRecord>();

function otpHash(phone: string, otp: string) {
  return createHash("sha256").update(`${phone}:${otp}`).digest("hex");
}

function msg91IsConfigured() {
  return Boolean(process.env.MSG91_AUTH_KEY && process.env.MSG91_OTP_TEMPLATE_ID);
}

function isProduction() {
  return process.env.NODE_ENV === "production";
}

export function normalizeOtpPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  throw new Error("Enter a valid mobile number with 10 to 15 digits");
}

export function otpPhoneLookupVariants(phone: string) {
  const normalized = normalizeOtpPhone(phone);
  const indianLocalNumber = normalized.startsWith("91") && normalized.length === 12 ? normalized.slice(2) : normalized;
  return Array.from(new Set([phone, phone.replace(/\D/g, ""), normalized, indianLocalNumber]));
}

async function sendWithMsg91(mobile: string) {
  const endpoint = new URL("https://control.msg91.com/api/v5/otp");
  endpoint.searchParams.set("mobile", mobile);
  endpoint.searchParams.set("authkey", process.env.MSG91_AUTH_KEY!);
  endpoint.searchParams.set("template_id", process.env.MSG91_OTP_TEMPLATE_ID!);

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    console.error("[Phone OTP] MSG91 request failed", { status: response.status });
    throw new Error("Unable to send a verification code right now. Please try again later.");
  }
}

export async function requestPhoneOtp(phone: string) {
  const mobile = normalizeOtpPhone(phone);

  if (msg91IsConfigured()) {
    await sendWithMsg91(mobile);
    return {
      delivery: "msg91" as const,
      expiresInSeconds: OTP_TTL_MS / 1000,
      developmentCode: undefined as string | undefined,
    };
  }

  if (isProduction()) {
    throw new Error("Mobile OTP delivery is not configured. Please contact support.");
  }

  const now = Date.now();
  const current = otpRecords.get(mobile);
  if (current && now - current.requestedAt < resendCooldownMs) {
    throw new Error("Please wait 30 seconds before requesting another code.");
  }

  const otp = randomInt(100000, 1_000_000).toString();
  otpRecords.set(mobile, {
    hash: otpHash(mobile, otp),
    expiresAt: now + OTP_TTL_MS,
    attempts: 0,
    requestedAt: now,
  });

  return {
    delivery: "development" as const,
    expiresInSeconds: OTP_TTL_MS / 1000,
    // This value is returned only by the non-production development fallback.
    developmentCode: otp,
  };
}

export async function verifyPhoneOtp(phone: string, otp: string) {
  const mobile = normalizeOtpPhone(phone);

  if (msg91IsConfigured()) {
    const endpoint = new URL("https://control.msg91.com/api/v5/otp/verify");
    endpoint.searchParams.set("mobile", mobile);
    endpoint.searchParams.set("otp", otp);
    const response = await fetch(endpoint, {
      headers: { authkey: process.env.MSG91_AUTH_KEY! },
    });
    if (!response.ok) return false;

    const payload = (await response.json().catch(() => ({}))) as { type?: string; message?: string };
    const message = payload.message?.toLowerCase() ?? "";
    return payload.type === "success" || message.includes("verified") || message.includes("success");
  }

  if (isProduction()) return false;

  const record = otpRecords.get(mobile);
  if (!record || record.expiresAt < Date.now() || record.attempts >= MAX_ATTEMPTS) {
    otpRecords.delete(mobile);
    return false;
  }

  record.attempts += 1;
  const submittedHash = Buffer.from(otpHash(mobile, otp));
  const expectedHash = Buffer.from(record.hash);
  const isValid = submittedHash.length === expectedHash.length && timingSafeEqual(submittedHash, expectedHash);
  if (isValid) otpRecords.delete(mobile);
  return isValid;
}

export function clearPhoneOtpStateForTests() {
  otpRecords.clear();
}
