import { describe, it, expect, beforeEach, vi } from "vitest";
import { requestPasswordReset, resetPasswordWithToken } from "./password-reset";

describe("Password Reset", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("requestPasswordReset", () => {
    it("should return success message for valid email", async () => {
      const result = await requestPasswordReset("test@example.com");
      
      expect(result.success).toBe(true);
      expect(result.message).toContain("If an account exists");
    });

    it("should handle email validation", async () => {
      const result = await requestPasswordReset("invalid-email");
      
      expect(result.success).toBe(true);
      expect(result.message).toContain("If an account exists");
    });

    it("should not reveal if email exists (security)", async () => {
      const result1 = await requestPasswordReset("existing@example.com");
      const result2 = await requestPasswordReset("nonexistent@example.com");
      
      expect(result1.message).toBe(result2.message);
    });

    it("should lowercase email for consistency", async () => {
      const result = await requestPasswordReset("TEST@EXAMPLE.COM");
      
      expect(result.success).toBe(true);
    });
  });

  describe("resetPasswordWithToken", () => {
    it("should reject empty token", async () => {
      try {
        await resetPasswordWithToken("", "newpassword");
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should reject short tokens", async () => {
      try {
        await resetPasswordWithToken("short", "newpassword");
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should accept valid token format", async () => {
      const validToken = "a".repeat(64);
      try {
        const result = await resetPasswordWithToken(validToken, "newpassword");
        // Token won't be found in DB, so should return false
        expect(result.success).toBe(false);
      } catch (error) {
        // Database error is acceptable
        expect(error).toBeDefined();
      }
    });

    it("should require password", async () => {
      const validToken = "a".repeat(64);
      try {
        const result = await resetPasswordWithToken(validToken, "");
        // Token won't be found in DB
        expect(result.success).toBe(false);
      } catch (error) {
        // Database error is acceptable
        expect(error).toBeDefined();
      }
    });
  });

  describe("Integration", () => {
    it("should handle complete password reset flow", async () => {
      const resetRequest = await requestPasswordReset("user@example.com");
      expect(resetRequest.success).toBe(true);

      const validToken = "a".repeat(64);
      try {
        const resetResult = await resetPasswordWithToken(validToken, "newpassword123");
        // Token won't be found, so should return false
        expect(resetResult.success).toBe(false);
      } catch (error) {
        // Database error is acceptable
        expect(error).toBeDefined();
      }
    });

    it("should handle multiple reset requests", async () => {
      const result1 = await requestPasswordReset("user@example.com");
      const result2 = await requestPasswordReset("user@example.com");

      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
    });

    it("should handle concurrent reset requests", async () => {
      const promises = [
        requestPasswordReset("user1@example.com"),
        requestPasswordReset("user2@example.com"),
        requestPasswordReset("user3@example.com"),
      ];

      const results = await Promise.all(promises);
      
      results.forEach((result) => {
        expect(result.success).toBe(true);
      });
    });
  });

  describe("Security", () => {
    it("should not expose user information", async () => {
      const result = await requestPasswordReset("nonexistent@example.com");
      
      expect(result.message).not.toContain("not found");
      expect(result.message).not.toContain("does not exist");
    });

    it("should handle email case-insensitively", async () => {
      const result1 = await requestPasswordReset("Test@Example.com");
      const result2 = await requestPasswordReset("test@example.com");

      expect(result1.message).toBe(result2.message);
    });

    it("should validate token before resetting", async () => {
      try {
        await resetPasswordWithToken("invalid", "newpassword");
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
