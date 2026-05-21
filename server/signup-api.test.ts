import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Sign-up API", () => {
  it("should create a signup with valid data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Mock the createSignup function
    vi.spyOn(db, "createSignup").mockResolvedValueOnce({ ok: 1 } as any);

    const result = await caller.signup.create({
      name: "John Doe",
      email: "john@example.com",
      phone: "+91 9876543210",
      preferredDestination: "Jakhoo Temple",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Sign-up successful");
  });

  it("should reject signup with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.signup.create({
        name: "John Doe",
        email: "invalid-email",
        phone: "+91 9876543210",
        preferredDestination: "Jakhoo Temple",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("email");
    }
  });

  it("should reject signup with empty name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.signup.create({
        name: "",
        email: "john@example.com",
        phone: "+91 9876543210",
        preferredDestination: "Jakhoo Temple",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Name");
    }
  });

  it("should handle optional fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    vi.spyOn(db, "createSignup").mockResolvedValueOnce({ ok: 1 } as any);

    const result = await caller.signup.create({
      name: "Jane Smith",
      email: "jane@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });

  it("should retrieve all signups", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const mockSignups = [
      { id: 1, name: "John", email: "john@example.com", phone: null, preferredDestination: null, createdAt: new Date() },
      { id: 2, name: "Jane", email: "jane@example.com", phone: "+91 123", preferredDestination: "Ridge", createdAt: new Date() },
    ];

    vi.spyOn(db, "getAllSignups").mockResolvedValueOnce(mockSignups as any);

    const result = await caller.signup.list();

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("John");
    expect(result[1].preferredDestination).toBe("Ridge");
  });
});
