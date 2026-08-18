import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";
import { sdk } from "./_core/sdk";
import type { TrpcContext } from "./_core/context";
import { COOKIE_NAME } from "../shared/const";

type CookieCall = {
  name: string;
  value: string;
  options: Record<string, unknown>;
};

function createPublicContext() {
  const cookies: CookieCall[] = [];
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      cookie: (name: string, value: string, options: Record<string, unknown>) => {
        cookies.push({ name, value, options });
      },
    } as TrpcContext["res"],
  };

  return { ctx, cookies };
}

describe("emailAuth.signup", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("normalizes formatted input, creates the credential, and sets a valid named session cookie", async () => {
    const { ctx, cookies } = createPublicContext();
    const user = {
      id: 42,
      openId: "email_0123456789abcdef0123456789abcdef0123456789abcdef",
      name: "New Visitor",
      email: "visitor@example.com",
      phone: "919876543210",
    };
    const getByEmail = vi.spyOn(db, "getAuthCredentialByEmail").mockResolvedValueOnce(undefined);
    const getByPhone = vi.spyOn(db, "getAuthCredentialByPhone").mockResolvedValueOnce(undefined);
    const createUser = vi.spyOn(db, "createEmailUser").mockResolvedValueOnce(user as any);
    const createCredential = vi.spyOn(db, "createAuthCredential").mockResolvedValueOnce({ ok: 1 } as any);
    const createSession = vi.spyOn(sdk, "createSessionToken").mockResolvedValueOnce("signed-session-token");

    const result = await appRouter.createCaller(ctx).emailAuth.signup({
      name: "  New Visitor  ",
      email: " Visitor@Example.COM ",
      phone: "+91 98765 43210",
      password: "",
    });

    expect(result).toMatchObject({ success: true, data: { userId: 42, email: "visitor@example.com" } });
    expect(getByEmail).toHaveBeenCalledWith("visitor@example.com");
    expect(getByPhone).toHaveBeenCalledWith("919876543210");
    expect(createUser).toHaveBeenCalledWith({ name: "New Visitor", email: "visitor@example.com", phone: "919876543210" });
    expect(createCredential).toHaveBeenCalledWith({ userId: 42, email: "visitor@example.com", phone: "919876543210", passwordHash: "" });
    expect(createSession).toHaveBeenCalledWith(user.openId, { name: "New Visitor" });
    expect(cookies).toHaveLength(1);
    expect(cookies[0]).toMatchObject({ name: COOKIE_NAME, value: "signed-session-token", options: { httpOnly: true, secure: true } });
  });

  it("accepts a long valid email while delegating compact identifier generation to the persistence helper", async () => {
    const { ctx } = createPublicContext();
    const longEmail = `${"traveler".repeat(38)}@example.com`;
    vi.spyOn(db, "getAuthCredentialByEmail").mockResolvedValueOnce(undefined);
    vi.spyOn(db, "getAuthCredentialByPhone").mockResolvedValueOnce(undefined);
    const createUser = vi.spyOn(db, "createEmailUser").mockResolvedValueOnce({
      id: 43,
      openId: "email_abcdefabcdefabcdefabcdefabcdefabcdefabcdefabcdef",
      name: "Long Email Visitor",
      email: longEmail,
      phone: "9876543210",
    } as any);
    vi.spyOn(db, "createAuthCredential").mockResolvedValueOnce({ ok: 1 } as any);
    vi.spyOn(sdk, "createSessionToken").mockResolvedValueOnce("signed-session-token");

    const result = await appRouter.createCaller(ctx).emailAuth.signup({
      name: "Long Email Visitor",
      email: longEmail,
      phone: "9876543210",
      password: "",
    });

    expect(result.success).toBe(true);
    expect(createUser).toHaveBeenCalledWith({ name: "Long Email Visitor", email: longEmail, phone: "9876543210" });
  });
});
