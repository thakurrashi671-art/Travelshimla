import { describe, it, expect, beforeAll } from "vitest";
import { createAuthCredential, getAuthCredentialByEmail, getAuthCredentialByPhone, verifyPassword } from "./db";

describe("Email Authentication with Phone Number", () => {
  // Generate unique test data for each test run to avoid conflicts
  const timestamp = Date.now();
  const randomSuffix = Math.floor(Math.random() * 100000);
  const testEmail = `test-${timestamp}-${randomSuffix}@example.com`;
  const testPhone = `98765${String(timestamp).slice(-4)}${String(randomSuffix).slice(-2)}`;
  const testPassword = "TestPassword123";

  beforeAll(async () => {
    // No cleanup needed - using unique test data for each run
    console.log(`Running tests with email: ${testEmail}, phone: ${testPhone}`);
  });

  it("should create auth credential with email, phone, and password", async () => {
    const result = await createAuthCredential({
      userId: 1,
      email: testEmail,
      phone: testPhone,
      passwordHash: testPassword,
    });

    expect(result).toBeDefined();
  });

  it("should retrieve auth credential by email", async () => {
    const credential = await getAuthCredentialByEmail(testEmail);

    expect(credential).toBeDefined();
    expect(credential?.email).toBe(testEmail);
    expect(credential?.phone).toBe(testPhone);
    expect(credential?.userId).toBe(1);
  });

  it("should retrieve auth credential by phone", async () => {
    const credential = await getAuthCredentialByPhone(testPhone);

    expect(credential).toBeDefined();
    expect(credential?.phone).toBe(testPhone);
  });

  it("should verify password correctly", async () => {
    const credential = await getAuthCredentialByEmail(testEmail);

    if (!credential) {
      throw new Error("Credential not found");
    }

    const isValid = verifyPassword(testPassword, credential.passwordHash);
    expect(isValid).toBe(true);
  });

  it("should reject incorrect password", async () => {
    const credential = await getAuthCredentialByEmail(testEmail);

    if (!credential) {
      throw new Error("Credential not found");
    }

    const isValid = verifyPassword("WrongPassword123", credential.passwordHash);
    expect(isValid).toBe(false);
  });

  it("should return undefined for non-existent email", async () => {
    const credential = await getAuthCredentialByEmail("nonexistent@example.com");
    expect(credential).toBeUndefined();
  });

  it("should return undefined for non-existent phone", async () => {
    const credential = await getAuthCredentialByPhone(`9999999999${Date.now()}`);
    expect(credential).toBeUndefined();
  });
});
