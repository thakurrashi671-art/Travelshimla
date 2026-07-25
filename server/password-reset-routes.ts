import { Router, Request, Response } from "express";
import { resetPasswordWithToken } from "./password-reset";

export function createPasswordResetRoutes(): Router {
  const router = Router();

  /**
   * POST /api/auth/reset-password
   * Reset user password with valid token
   */
  router.post("/reset-password", async (req: Request, res: Response) => {
    try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "Token and new password are required",
        });
      }

      const result = await resetPasswordWithToken(token, newPassword);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message || "Failed to reset password",
        });
      }

      return res.json({
        success: true,
        message: "Password reset successfully",
      });
    } catch (error) {
      console.error("[Password Reset API] Error:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });

  return router;
}
