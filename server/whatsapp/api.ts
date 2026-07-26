/**
 * WhatsApp API Integration
 * Handles communication with WhatsApp Business API
 */

import { whatsappConfigManager } from './config';

export interface WhatsAppMessage {
  to: string;
  type: 'text' | 'template' | 'media';
  text?: {
    body: string;
  };
  template?: {
    name: string;
    language: {
      code: string;
    };
    components?: any[];
  };
  media?: {
    type: 'image' | 'video' | 'audio' | 'document';
    url?: string;
    id?: string;
  };
}

export interface WhatsAppResponse {
  messages: Array<{
    id: string;
    message_status: string;
  }>;
  contacts: Array<{
    input: string;
    wa_id: string;
  }>;
}

export interface WebhookMessage {
  from: string;
  id: string;
  timestamp: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location' | 'contacts';
  text?: {
    body: string;
  };
  image?: {
    id: string;
    mime_type: string;
    sha256: string;
    caption?: string;
  };
  video?: {
    id: string;
    mime_type: string;
    sha256: string;
    caption?: string;
  };
  audio?: {
    id: string;
    mime_type: string;
    sha256: string;
  };
  document?: {
    id: string;
    mime_type: string;
    sha256: string;
    filename: string;
  };
  location?: {
    latitude: number;
    longitude: number;
    name?: string;
    address?: string;
  };
  contacts?: Array<{
    phones: Array<{ phone: string }>;
    emails?: Array<{ email: string }>;
    name: { formatted_name: string };
  }>;
}

/**
 * WhatsApp API Client
 */
export class WhatsAppAPI {
  /**
   * Send a text message via WhatsApp
   */
  async sendTextMessage(recipientPhoneNumber: string, messageText: string): Promise<WhatsAppResponse> {
    if (!whatsappConfigManager.isEnabled()) {
      throw new Error('WhatsApp integration is not enabled');
    }

    const config = whatsappConfigManager.getConfig();
    const formattedPhone = whatsappConfigManager.formatPhoneNumber(recipientPhoneNumber);

    const payload: WhatsAppMessage = {
      to: formattedPhone,
      type: 'text',
      text: {
        body: messageText,
      },
    };

    return this.sendRequest(payload);
  }

  /**
   * Send a template message via WhatsApp
   */
  async sendTemplateMessage(
    recipientPhoneNumber: string,
    templateName: string,
    components?: any[]
  ): Promise<WhatsAppResponse> {
    if (!whatsappConfigManager.isEnabled()) {
      throw new Error('WhatsApp integration is not enabled');
    }

    const formattedPhone = whatsappConfigManager.formatPhoneNumber(recipientPhoneNumber);

    const payload: WhatsAppMessage = {
      to: formattedPhone,
      type: 'template',
      template: {
        name: templateName,
        language: {
          code: 'en_US',
        },
        components,
      },
    };

    return this.sendRequest(payload);
  }

  /**
   * Send a media message via WhatsApp
   */
  async sendMediaMessage(
    recipientPhoneNumber: string,
    mediaType: 'image' | 'video' | 'audio' | 'document',
    mediaUrl: string,
    caption?: string
  ): Promise<WhatsAppResponse> {
    if (!whatsappConfigManager.isEnabled()) {
      throw new Error('WhatsApp integration is not enabled');
    }

    const formattedPhone = whatsappConfigManager.formatPhoneNumber(recipientPhoneNumber);

    const payload: WhatsAppMessage = {
      to: formattedPhone,
      type: 'media',
      media: {
        type: mediaType,
        url: mediaUrl,
      },
    };

    return this.sendRequest(payload);
  }

  /**
   * Send request to WhatsApp API
   */
  private async sendRequest(payload: WhatsAppMessage): Promise<WhatsAppResponse> {
    const config = whatsappConfigManager.getConfig();
    const endpoint = whatsappConfigManager.getApiEndpoint();

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`WhatsApp API error: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data = (await response.json()) as WhatsAppResponse;
      console.log('[WhatsApp] Message sent successfully:', data);
      return data;
    } catch (error) {
      console.error('[WhatsApp] Failed to send message:', error);
      throw error;
    }
  }

  /**
   * Parse incoming webhook message
   */
  parseWebhookMessage(webhookData: any): WebhookMessage | null {
    try {
      const entry = webhookData.entry?.[0];
      const change = entry?.changes?.[0];
      const message = change?.value?.messages?.[0];

      if (!message) {
        return null;
      }

      return {
        from: message.from,
        id: message.id,
        timestamp: message.timestamp,
        type: message.type,
        text: message.text,
        image: message.image,
        video: message.video,
        audio: message.audio,
        document: message.document,
        location: message.location,
        contacts: message.contacts,
      };
    } catch (error) {
      console.error('[WhatsApp] Error parsing webhook message:', error);
      return null;
    }
  }

  /**
   * Get media URL from media ID
   */
  async getMediaUrl(mediaId: string): Promise<string> {
    if (!whatsappConfigManager.isEnabled()) {
      throw new Error('WhatsApp integration is not enabled');
    }

    const config = whatsappConfigManager.getConfig();

    try {
      const response = await fetch(`https://graph.instagram.com/v18.0/${mediaId}`, {
        headers: {
          'Authorization': `Bearer ${config.accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to get media URL: ${response.status}`);
      }

      const data = (await response.json()) as { url: string };
      return data.url;
    } catch (error) {
      console.error('[WhatsApp] Error getting media URL:', error);
      throw error;
    }
  }

  /**
   * Mark message as read
   */
  async markAsRead(messageId: string): Promise<void> {
    if (!whatsappConfigManager.isEnabled()) {
      throw new Error('WhatsApp integration is not enabled');
    }

    const config = whatsappConfigManager.getConfig();

    try {
      const response = await fetch(
        `https://graph.instagram.com/v18.0/${config.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${config.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            status: 'read',
            message_id: messageId,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to mark message as read: ${response.status}`);
      }

      console.log('[WhatsApp] Message marked as read:', messageId);
    } catch (error) {
      console.error('[WhatsApp] Error marking message as read:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const whatsappAPI = new WhatsAppAPI();
