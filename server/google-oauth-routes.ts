import type { Express, Request, Response } from "express";
import { exchangeGoogleCode, handleGoogleOAuthCallback } from "./google-oauth";
import { randomBytes } from "crypto";

const GOOGLE_STATE_STORE = new Map<string, number>();
const STATE_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

/**
 * Register Google OAuth routes
 */
export function registerGoogleOAuthRoutes(app: Express) {
  /**
   * Initiate Google OAuth flow
   */
  app.get("/api/oauth/google/login", (req: Request, res: Response) => {
    try {
      const state = randomBytes(32).toString("hex");
      const expiresAt = Date.now() + STATE_EXPIRY_MS;
      GOOGLE_STATE_STORE.set(state, expiresAt);

      const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
      const redirectUri = `${req.protocol}://${req.get("host")}/api/oauth/google/callback`;
      const scope = "openid email profile";

      const params = new URLSearchParams({
        client_id: clientId || "",
        redirect_uri: redirectUri,
        response_type: "code",
        scope,
        state,
        access_type: "offline",
      });

      const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
      res.json({ authUrl });
    } catch (error) {
      console.error("[Google OAuth] Login initiation failed:", error);
      res.status(500).json({ error: "Failed to initiate Google login" });
    }
  });

  /**
   * Google OAuth callback handler
   */
  app.get("/api/oauth/google/callback", async (req: Request, res: Response) => {
    const code = req.query.code as string;
    const state = req.query.state as string;

    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }

    try {
      // Verify state
      const expiresAt = GOOGLE_STATE_STORE.get(state);
      if (!expiresAt || Date.now() > expiresAt) {
        res.status(400).json({ error: "Invalid or expired state" });
        return;
      }
      GOOGLE_STATE_STORE.delete(state);

      // Build absolute redirect URI for token exchange
      const absoluteCallbackUrl = `${req.protocol}://${req.get("host")}/api/oauth/google/callback`;
      
      // Exchange code for tokens and get user profile
      const profile = await exchangeGoogleCode(code, absoluteCallbackUrl);

      // Handle callback and create session
      const result = await handleGoogleOAuthCallback(profile, req, res);

      // Redirect to home page on success
      res.redirect(302, "/");
    } catch (error) {
      console.error("[Google OAuth] Callback failed:", error);
      res.status(500).json({ error: "Google OAuth callback failed" });
    }
  });
}
