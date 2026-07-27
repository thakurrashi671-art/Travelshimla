/**
 * Simple WhatsApp Forwarding Routes
 * Handles chat message forwarding to WhatsApp without external API
 */

import { Router, Request, Response } from 'express';
import { simpleWhatsAppForwarder } from './whatsapp/simple-forward';
import { getChatMessages } from './db';

const router = Router();

/**
 * Forward a chat message to WhatsApp
 * Generates a WhatsApp Web link that opens with the pre-filled message
 */
router.post('/forward-message', async (req: Request, res: Response) => {
  try {
    const { sessionId, senderName, message, senderEmail } = req.body;

    if (!sessionId || !senderName || !message) {
      return res.status(400).json({
        error: 'Missing required fields: sessionId, senderName, message',
      });
    }

    // Create formatted notification message
    const notificationMessage = simpleWhatsAppForwarder.createNotificationMessage(
      senderName,
      message,
      senderEmail,
      req.body.senderPhone
    );

    // Generate WhatsApp Web link
    const whatsappLink = simpleWhatsAppForwarder.generateAdminLink(notificationMessage);

    console.log('[WhatsApp] Message forwarding link generated for session:', sessionId);

    res.json({
      success: true,
      whatsappLink,
      message: 'Click the link to open WhatsApp Web and send the message',
      adminPhone: simpleWhatsAppForwarder.getConfig().adminPhoneNumber,
    });
  } catch (error) {
    console.error('[WhatsApp] Error forwarding message:', error);
    res.status(500).json({ error: 'Failed to generate WhatsApp link' });
  }
});

/**
 * Get WhatsApp Web link for admin
 */
router.get('/admin-link', (req: Request, res: Response) => {
  try {
    const link = simpleWhatsAppForwarder.getAdminWhatsAppLink();
    const config = simpleWhatsAppForwarder.getConfig();

    res.json({
      success: true,
      whatsappLink: link,
      adminPhone: config.adminPhoneNumber,
      message: 'Click to open WhatsApp Web with admin',
    });
  } catch (error) {
    console.error('[WhatsApp] Error getting admin link:', error);
    res.status(500).json({ error: 'Failed to generate admin link' });
  }
});

/**
 * Update admin phone number
 */
router.post('/update-phone', (req: Request, res: Response) => {
  try {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const success = simpleWhatsAppForwarder.updateAdminPhoneNumber(phoneNumber);

    if (!success) {
      return res.status(400).json({
        error: 'Invalid phone number format. Please use format: 7018636578 or 917018636578',
      });
    }

    res.json({
      success: true,
      message: 'Admin phone number updated successfully',
      adminPhone: simpleWhatsAppForwarder.getConfig().adminPhoneNumber,
    });
  } catch (error) {
    console.error('[WhatsApp] Error updating phone number:', error);
    res.status(500).json({ error: 'Failed to update phone number' });
  }
});

/**
 * Get WhatsApp configuration status
 */
router.get('/status', (req: Request, res: Response) => {
  try {
    const config = simpleWhatsAppForwarder.getConfig();

    res.json({
      success: true,
      enabled: config.enabled,
      adminPhone: config.adminPhoneNumber,
      type: 'simple-webhook',
      message: 'WhatsApp forwarding service is active',
    });
  } catch (error) {
    console.error('[WhatsApp] Error getting status:', error);
    res.status(500).json({ error: 'Failed to get status' });
  }
});

/**
 * Get chat session details with WhatsApp link
 */
router.get('/session/:sessionId', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    // Get chat messages for this session
    const messages = await getChatMessages(sessionId);

    if (messages.length === 0) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // Get the first user message
    const userMessage = messages.find((m) => m.sender === 'user');

    if (!userMessage) {
      return res.status(404).json({ error: 'No user messages in session' });
    }

    // Generate WhatsApp link
    const whatsappLink = simpleWhatsAppForwarder.generateAdminLink(userMessage.message);

    res.json({
      success: true,
      sessionId,
      messageCount: messages.length,
      whatsappLink,
      adminPhone: simpleWhatsAppForwarder.getConfig().adminPhoneNumber,
      messages: messages.map((m) => ({
        sender: m.sender,
        message: m.message,
        createdAt: m.createdAt,
      })),
    });
  } catch (error) {
    console.error('[WhatsApp] Error getting session:', error);
    res.status(500).json({ error: 'Failed to get session details' });
  }
});

export default router;
