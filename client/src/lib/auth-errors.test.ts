import { describe, expect, it } from "vitest";
import { determineAuthErrorType, getAuthErrorMessage } from "./auth-errors";

describe("account creation error messaging", () => {
  it("shows a specific recovery message when an email or phone number is already registered", () => {
    const type = determineAuthErrorType(new Error("Email already registered"));

    expect(type).toBe("duplicate_account");
    expect(getAuthErrorMessage(type)).toContain("already uses this email or phone number");
  });

  it("keeps unknown failures generic without exposing server internals", () => {
    const type = determineAuthErrorType(new Error("SQL connection failed"));

    expect(type).toBe("unknown");
    expect(getAuthErrorMessage(type)).toBe("An unexpected error occurred. Please try again.");
  });
});
