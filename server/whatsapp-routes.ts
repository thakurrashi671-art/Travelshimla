/**
 * WhatsApp Webhook Routes
 * Handles incoming WhatsApp messages and status updates
 */

import { Router, Request, Response } from 'express';
import { whatsappConfigManager } from './whatsapp/config';
import { whatsappAPI } from './whatsapp/api';
import { createChatMessage } from './db';

const router = Router();

/**
 * Webhook verification endpoint (GET)
 * WhatsApp sends a verification request to confirm the webhook
 */
router.get('/webhook', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  // Verify the token
  if (mode === 'subscribe' && whatsappConfigManager.verifyWebhookToken(token as string)) {
    console.log('[WhatsApp] Webhook verified');
    res.status(200).send(challenge);
  } else {
    console.error('[WhatsApp] Webhook verification failed');
    res.status(403).send('Forbidden');
  }
});

/**
 * Webhook message receiver endpoint (POST)
 * Receives incoming WhatsApp messages and status updates
 */
router.post('/webhook', async (req: Request, res: Response) => {
  try {
    const webhookData = req.body;

    // Always respond with 200 to acknowledge receipt
    res.status(200).json({ received: true });

    // Check if this is a message event
    const entry = webhookData.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;

    if (!value) {
      console.log('[WhatsApp] No value in webhook data');
      return;
    }

    // Handle incoming messages
    if (value.messages) {
      await handleIncomingMessages(value.messages, value.contacts);
    }

    // Handle message status updates
    if (value.statuses) {
      await handleStatusUpdates(value.statuses);
    }
  } catch (error) {
    console.error('[WhatsApp] Error processing webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Handle incoming WhatsApp messages
 */
async function handleIncomingMessages(messages: any[], contacts: any[]): Promise<void> {
  for (const message of messages) {
    try {
      const parsedMessage = whatsappAPI.parseWebhookMessage({ entry: [{ changes: [{ value: { messages: [message], contacts } }] }] });

      if (!parsedMessage) {
        continue;
      }

      console.log('[WhatsApp] Received message from:', parsedMessage.from);
      console.log('[WhatsApp] Message type:', parsedMessage.type);

      // Extract message content
      let messageContent = '';
      if (parsedMessage.type === 'text' && parsedMessage.text?.body) {
        messageContent = parsedMessage.text.body;
      } else if (parsedMessage.type === 'image' && parsedMessage.image?.caption) {
        messageContent = `[Image] ${parsedMessage.image.caption}`;
      } else if (parsedMessage.type === 'video' && parsedMessage.video?.caption) {
        messageContent = `[Video] ${parsedMessage.video.caption}`;
      } else if (parsedMessage.type === 'audio') {
        messageContent = '[Audio message]';
      } else if (parsedMessage.type === 'document' && parsedMessage.document?.filename) {
        messageContent = `[Document] ${parsedMessage.document.filename}`;
      } else if (parsedMessage.type === 'location' && parsedMessage.location) {
        messageContent = `[Location] ${parsedMessage.location.name || `${parsedMessage.location.latitude}, ${parsedMessage.location.longitude}`}`;
      } else {
        messageContent = `[${parsedMessage.type}]`;
      }

      // Store the message in database
      const senderPhoneNumber = parsedMessage.from;
      const senderName = contacts?.[0]?.profile?.name || `User ${senderPhoneNumber}`;

      // Create or get session for this WhatsApp user
      const sessionId = `whatsapp_${senderPhoneNumber}`;

      // Store the incoming message
      try {
        await createChatMessage({
          sessionId,
          sender: 'user',
          message: messageContent,
        });
      } catch (dbError) {
        console.error('[WhatsApp] Error storing message in database:', dbError);
      }

      console.log('[WhatsApp] Message stored in database');

      // Mark message as read
      await whatsappAPI.markAsRead(parsedMessage.id);

      // Send acknowledgment message
      await whatsappAPI.sendTextMessage(
        senderPhoneNumber,
        'Thank you for your message! Our team will respond shortly.'
      );
    } catch (error) {
      console.error('[WhatsApp] Error handling incoming message:', error);
    }
  }
}

/**
 * Handle message status updates
 */
async function handleStatusUpdates(statuses: any[]): Promise<void> {
  for (const status of statuses) {
    try {
      const messageId = status.id;
      const statusType = status.status; // sent, delivered, read, failed

      console.log(`[WhatsApp] Message ${messageId} status: ${statusType}`);

      // Update message status in database if needed
      // This would require adding a status field to chatMessages table
    } catch (error) {
      console.error('[WhatsApp] Error handling status update:', error);
    }
  }
}

/**
 * Send message to WhatsApp user
 * This endpoint allows the admin to send messages to WhatsApp users
 */
router.post('/send', async (req: Request, res: Response) => {
  try {
    if (!whatsappConfigManager.isEnabled()) {
      return res.status(400).json({ error: 'WhatsApp integration is not enabled' });
    }

    const { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
      return res.status(400).json({ error: 'Phone number and message are required' });
    }

    // Send message via WhatsApp
    const result = await whatsappAPI.sendTextMessage(phoneNumber, message);

    // Store the sent message
    const sessionId = `whatsapp_${phoneNumber}`;
    await createChatMessage({
      sessionId,
      sender: 'bot',
      message,
    });

    res.json({
      success: true,
      messageId: result.messages?.[0]?.id,
      status: result.messages?.[0]?.message_status,
    });
  } catch (error) {
    console.error('[WhatsApp] Error sending message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

/**
 * Get WhatsApp configuration status
 */
router.get('/status', (req: Request, res: Response) => {
  const config = whatsappConfigManager.getConfig();

  res.json({
    enabled: config.enabled,
    phoneNumber: config.phoneNumber,
    configured: !!config.accessToken && !!config.phoneNumberId,
  });
});

export default router;
