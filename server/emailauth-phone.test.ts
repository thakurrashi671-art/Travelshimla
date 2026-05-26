import { describe, it, expect, beforeAll } from "vitest";
import { createAuthCredential, getAuthCredentialByEmail, getAuthCredentialByPhone, verifyPassword } from "./db";

describe("Email Authentication with Phone Number", () => {
  const testEmail = `test-${Date.now()}@example.com`;
  const testPhone = `${9876543210 + Date.now() % 1000}`;
  const testPassword = "TestPassword123";

  beforeAll(async () => {
    // Clean up any existing test data
    try {
      const existing = await getAuthCredentialByEmail(testEmail);
      if (existing) {
        console.log("Test data already exists, skipping cleanup");
      }
    } catch (error) {
      console.log("No existing test data to clean up");
    }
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
