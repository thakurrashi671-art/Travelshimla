import { Router } from "express";
import { createChatMessage } from "./db";

/**
 * Chat API Routes
 * Handles storing chat messages from the website chat interface
 */
export function createChatRoutes(): Router {
  const router = Router();

  /**
   * POST /api/chat/send
   * Stores a chat message from the user
   */
  router.post("/send", async (req, res) => {
    try {
      const { message, timestamp, senderName, senderPhone, senderEmail } = req.body;

      // Validate input
      if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
          success: false,
          error: "Message is required and must be a non-empty string",
        });
      }

      // Generate a session ID (in a real app, this would be tied to user session)
      const sessionId = req.headers["x-session-id"] as string || `session-${Date.now()}`;

      // Create chat message with user contact info
      const chatMessage = await createChatMessage({
        message: message.trim(),
        sender: "user",
        sessionId,
        userId: null, // Can be populated if user is authenticated
        senderName: senderName || undefined,
        senderPhone: senderPhone || undefined,
        senderEmail: senderEmail || undefined,
        createdAt: new Date(timestamp || Date.now()),
      });

      return res.json({
        success: true,
        message: "Message sent successfully",
        data: chatMessage,
      });
    } catch (error) {
      console.error("[Chat API] Error sending message:", error);
      return res.status(500).json({
        success: false,
        error: "Failed to send message",
      });
    }
  });

  /**
   * GET /api/chat/messages/:sessionId
   * Retrieves chat messages for a session
   */
  router.get("/messages/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;

      if (!sessionId || typeof sessionId !== "string") {
        return res.status(400).json({
          success: false,
          error: "Session ID is required",
        });
      }

      const messages = await getChatMessages(sessionId);

      return res.json({
        success: true,
        data: messages,
      });
    } catch (error) {
      console.error("[Chat API] Error retrieving messages:", error);
      return res.status(500).json({
        success: false,
        error: "Failed to retrieve messages",
      });
    }
  });

  return router;
}

// Import getChatMessages from db
import { getChatMessages } from "./db";
