import { getDb } from "./db";
import { authCredentials, passwordResetTokens, users } from "../drizzle/schema";
import { eq, and, isNull } from "drizzle-orm";
import crypto from "crypto";
import { sendPasswordResetEmail } from "./email-service";

interface PasswordResetResponse {
  success: boolean;
  message: string;
  token?: string; // Only returned in dev/test mode
}

/**
 * Request a password reset for a user
 * Generates a reset token and stores it in the database with 1-hour expiry
 */
export async function requestPasswordReset(
  email: string
): Promise<PasswordResetResponse> {
  try {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    // Find auth credentials by email
    const creds = await db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.email, email.toLowerCase()))
      .limit(1);

    if (!creds || creds.length === 0) {
      // Don't reveal if email exists for security
      return {
        success: true,
        message: "If an account exists with this email, a reset link will be sent.",
      };
    }

    // Generate reset token (32 bytes = 64 hex chars)
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    
    // Token expires in 1 hour
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    // Store reset token in database
    await db.insert(passwordResetTokens).values({
      userId: creds[0].userId,
      tokenHash: resetTokenHash,
      expiresAt: expiresAt,
    });

    // Send password reset email
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;
    
    const emailSent = await sendPasswordResetEmail({
      recipientEmail: email,
      resetToken: resetToken,
      resetLink: resetLink,
    });

    if (!emailSent) {
      console.warn(
        `[Password Reset] Failed to send email to ${email}, but token was created`
      );
    }

    console.log(
      `[Password Reset] Reset token generated for ${email}. Expires at ${expiresAt.toISOString()}. Email sent: ${emailSent}`
    );

    return {
      success: true,
      message: "If an account exists with this email, a reset link will be sent.",
      token: process.env.NODE_ENV === "development" ? resetToken : undefined,
    };
  } catch (error) {
    console.error("[Password Reset] Error:", error);
    throw new Error("Failed to process password reset request");
  }
}

/**
 * Validate and reset password using reset token
 * Verifies token exists, hasn't expired, and hasn't been used
 */
export async function resetPasswordWithToken(
  token: string,
  newPasswordHash: string
): Promise<PasswordResetResponse> {
  try {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    if (!token || token.length < 32) {
      throw new Error("Invalid or expired reset token");
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Find valid, unused reset token
    const resetTokenRecord = await db
      .select()
      .from(passwordResetTokens)
      .where(
        and(
          eq(passwordResetTokens.tokenHash, tokenHash),
          isNull(passwordResetTokens.usedAt) // Not yet used
        )
      )
      .limit(1);

    if (!resetTokenRecord || resetTokenRecord.length === 0) {
      return {
        success: false,
        message: "Invalid or expired reset token",
      };
    }

    const tokenRecord = resetTokenRecord[0];

    // Check if token has expired
    if (new Date() > tokenRecord.expiresAt) {
      return {
        success: false,
        message: "Reset token has expired",
      };
    }

    // Get user and auth credentials
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, tokenRecord.userId))
      .limit(1);

    if (!user || user.length === 0) {
      return {
        success: false,
        message: "User not found",
      };
    }

    const userCreds = await db
      .select()
      .from(authCredentials)
      .where(eq(authCredentials.userId, tokenRecord.userId))
      .limit(1);

    if (!userCreds || userCreds.length === 0) {
      return {
        success: false,
        message: "User credentials not found",
      };
    }

    // Update password hash and mark token as used
    await Promise.all([
      db
        .update(authCredentials)
        .set({
          passwordHash: newPasswordHash,
          updatedAt: new Date(),
        })
        .where(eq(authCredentials.userId, tokenRecord.userId)),
      db
        .update(passwordResetTokens)
        .set({
          usedAt: new Date(),
        })
        .where(eq(passwordResetTokens.id, tokenRecord.id)),
    ]);

    console.log(
      `[Password Reset] Password successfully reset for user ${tokenRecord.userId}`
    );

    return {
      success: true,
      message: "Password has been reset successfully",
    };
  } catch (error) {
    console.error("[Password Reset] Error:", error);
    throw new Error("Failed to reset password");
  }
}

/**
 * Clean up expired reset tokens
 * Should be run periodically (e.g., daily via cron job)
 */
export async function cleanupExpiredTokens(): Promise<number> {
  try {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    await db
      .delete(passwordResetTokens)
      .where(
        isNull(passwordResetTokens.usedAt) // Delete unused tokens
      );

    console.log(`[Password Reset] Cleaned up expired tokens`);
    return 0;
  } catch (error) {
    console.error("[Password Reset] Cleanup error:", error);
    throw new Error("Failed to cleanup expired tokens");
  }
}
