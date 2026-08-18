import { describe, it, expect, beforeAll } from "vitest";
import { createEmailUser, createAuthCredential, getAuthCredentialByEmail, verifyPassword, getUserByOpenId } from "./db";
import { sdk } from "./_core/sdk";

describe("Email Authentication with Session Creation", () => {
  const testEmail = `session-test-${Date.now()}@example.com`;
  const testPhone = `9${Date.now().toString().slice(-9)}`;
  const testPassword = "TestPassword123";
  let createdUser: any;

  beforeAll(async () => {
    // Create a test user
    createdUser = await createEmailUser({
      email: testEmail,
      phone: testPhone,
      name: "Test User",
    });
  });

  it("should create email user with openId", async () => {
    expect(createdUser).toBeDefined();
    expect(createdUser?.id).toBeDefined();
    expect(createdUser?.openId).toBeDefined();
    expect(createdUser?.email).toBe(testEmail);
    expect(createdUser?.phone).toBe(testPhone);
    expect(createdUser?.loginMethod).toBe("email");
  });

  it("should retrieve user by openId", async () => {
    if (!createdUser) {
      throw new Error("User not created");
    }

    const user = await getUserByOpenId(createdUser.openId);
    expect(user).toBeDefined();
    expect(user?.id).toBe(createdUser.id);
    expect(user?.openId).toBe(createdUser.openId);
  });

  it("should create auth credential linked to user", async () => {
    if (!createdUser) {
      throw new Error("User not created");
    }

    const authCred = await createAuthCredential({
      userId: createdUser.id,
      email: testEmail,
      phone: testPhone,
      passwordHash: testPassword,
    });

    expect(authCred).toBeDefined();
  });

  it("should verify password for authentication", async () => {
    const authCred = await getAuthCredentialByEmail(testEmail);
    if (!authCred) {
      throw new Error("Auth credential not found");
    }

    const isValid = verifyPassword(testPassword, authCred.passwordHash);
    expect(isValid).toBe(true);
    expect(authCred.userId).toBe(createdUser.id);
  });

  it("should have user record with correct login method", async () => {
    if (!createdUser) {
      throw new Error("User not created");
    }

    const user = await getUserByOpenId(createdUser.openId);
    expect(user?.loginMethod).toBe("email");
    expect(user?.role).toBe("user");
  });

  it("creates a session that can be verified for the email-based user", async () => {
    if (!createdUser) {
      throw new Error("User not created");
    }

    const token = await sdk.createSessionToken(createdUser.openId, {
      name: createdUser.name || "Travel Shimla visitor",
    });
    const session = await sdk.verifySession(token);

    expect(session).toMatchObject({
      openId: createdUser.openId,
      name: createdUser.name || "Travel Shimla visitor",
    });
  });
});
