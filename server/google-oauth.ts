import { Request, Response } from "express";
import * as db from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { sdk } from "./_core/sdk";

const COOKIE_NAME = "session";
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

interface GoogleProfile {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

/**
 * Handle Google OAuth callback
 * Creates or updates user and establishes session
 */
export async function handleGoogleOAuthCallback(
  profile: GoogleProfile,
  req: Request,
  res: Response
) {
  try {
    // Generate unique openId from Google ID
    const openId = `google_${profile.id}`;

    // Upsert user in database
    await db.upsertUser({
      openId: openId,
      name: profile.name || null,
      email: profile.email || null,
      loginMethod: "google",
      lastSignedIn: new Date(),
    });

    // Create session token using SDK
    const sessionToken = await sdk.createSessionToken(openId, {
      name: profile.name || "",
      expiresInMs: ONE_YEAR_MS,
    });

    // Set session cookie
    const cookieOptions = getSessionCookieOptions(req);
    res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

    // Return success with user data
    return {
      success: true,
      user: {
        openId: openId,
        email: profile.email,
        name: profile.name,
      },
    };
  } catch (error) {
    console.error("Google OAuth callback error:", error);
    throw error;
  }
}

/**
 * Generate Google OAuth authorization URL
 */
export function generateGoogleAuthUrl(state: string): string {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI || "/api/oauth/google/callback";
  const scope = "openid email profile";

  const params = new URLSearchParams({
    client_id: clientId || "",
    redirect_uri: redirectUri,
    response_type: "code",
    scope,
    state,
    access_type: "offline",
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

/**
 * Exchange Google authorization code for tokens
 */
export async function exchangeGoogleCode(code: string, redirectUri?: string): Promise<GoogleProfile> {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const finalRedirectUri = redirectUri || process.env.GOOGLE_OAUTH_REDIRECT_URI || "http://localhost:3000/api/oauth/google/callback";

  // Use form-encoded data for token exchange (Google standard)
  const params = new URLSearchParams({
    code,
    client_id: clientId || "",
    client_secret: clientSecret || "",
    redirect_uri: finalRedirectUri,
    grant_type: "authorization_code",
  });

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!tokenResponse.ok) {
    throw new Error("Failed to exchange Google authorization code");
  }

  const tokenData = await tokenResponse.json();
  const accessToken = tokenData.access_token;

  // Get user profile from Google
  const profileResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!profileResponse.ok) {
    throw new Error("Failed to fetch Google user profile");
  }

  const profile = await profileResponse.json();

  return {
    id: profile.id,
    email: profile.email,
    name: profile.name,
    picture: profile.picture,
  };
}
