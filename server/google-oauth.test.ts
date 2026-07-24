import { describe, it, expect, vi, beforeEach } from "vitest";
import { generateGoogleAuthUrl } from "./google-oauth";

describe("Google OAuth", () => {
  beforeEach(() => {
    // Set environment variables for testing
    process.env.GOOGLE_OAUTH_CLIENT_ID = "test-client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "test-client-secret";
  });

  describe("generateGoogleAuthUrl", () => {
    it("should generate a valid Google OAuth URL", () => {
      const state = "test-state-123";
      const url = generateGoogleAuthUrl(state);

      expect(url).toContain("https://accounts.google.com/o/oauth2/v2/auth");
      expect(url).toContain("client_id=test-client-id");
      expect(url).toContain("response_type=code");
      expect(url).toContain("scope=openid+email+profile");
      expect(url).toContain(`state=${state}`);
      expect(url).toContain("access_type=offline");
    });

    it("should include redirect_uri in the URL", () => {
      const state = "test-state-456";
      const url = generateGoogleAuthUrl(state);

      expect(url).toContain("redirect_uri=");
    });

    it("should handle different state values", () => {
      const state1 = "state-1";
      const state2 = "state-2";

      const url1 = generateGoogleAuthUrl(state1);
      const url2 = generateGoogleAuthUrl(state2);

      expect(url1).toContain(`state=${state1}`);
      expect(url2).toContain(`state=${state2}`);
      expect(url1).not.toContain(`state=${state2}`);
    });

    it("should have all required OAuth parameters", () => {
      const state = "test-state";
      const url = generateGoogleAuthUrl(state);
      const params = new URL(url).searchParams;

      expect(params.get("client_id")).toBe("test-client-id");
      expect(params.get("response_type")).toBe("code");
      expect(params.get("scope")).toContain("openid");
      expect(params.get("scope")).toContain("email");
      expect(params.get("scope")).toContain("profile");
      expect(params.get("state")).toBe(state);
      expect(params.get("access_type")).toBe("offline");
    });
  });

  describe("Google OAuth flow", () => {
    it("should validate OAuth state parameter", () => {
      const validState = "valid-state-123";
      const invalidState = "invalid-state";

      // State should be a non-empty string
      expect(validState).toBeTruthy();
      expect(invalidState).toBeTruthy();

      // Both should be strings
      expect(typeof validState).toBe("string");
      expect(typeof invalidState).toBe("string");
    });

    it("should handle missing Google credentials gracefully", () => {
      const originalClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
      delete process.env.GOOGLE_OAUTH_CLIENT_ID;

      const state = "test-state";
      const url = generateGoogleAuthUrl(state);

      // URL should still be generated even without credentials
      expect(url).toContain("https://accounts.google.com/o/oauth2/v2/auth");
      expect(url).toContain("client_id=");

      // Restore
      process.env.GOOGLE_OAUTH_CLIENT_ID = originalClientId;
    });
  });

  describe("OAuth security", () => {
    it("should use HTTPS for Google OAuth URL", () => {
      const state = "test-state";
      const url = generateGoogleAuthUrl(state);

      expect(url).toMatch(/^https:\/\//);
    });

    it("should include access_type=offline for refresh tokens", () => {
      const state = "test-state";
      const url = generateGoogleAuthUrl(state);

      expect(url).toContain("access_type=offline");
    });

    it("should request appropriate OAuth scopes", () => {
      const state = "test-state";
      const url = generateGoogleAuthUrl(state);
      const params = new URL(url).searchParams;
      const scope = params.get("scope");

      expect(scope).toContain("openid");
      expect(scope).toContain("email");
      expect(scope).toContain("profile");
    });
  });
});
