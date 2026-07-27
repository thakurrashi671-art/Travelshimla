/**
 * Simple WhatsApp Forwarding Service
 * Forwards chat messages to WhatsApp Web without requiring API credentials
 * Uses wa.me links to open WhatsApp conversations
 */

export interface WhatsAppMessage {
  from: string; // Sender name/email
  message: string; // Message content
  timestamp: Date;
  sessionId: string;
}

export interface WhatsAppForwardingConfig {
  adminPhoneNumber: string; // Admin's WhatsApp number (with country code, e.g., 917018636578)
  enabled: boolean;
}

/**
 * Simple WhatsApp Forwarding Service
 */
export class SimpleWhatsAppForwarder {
  private config: WhatsAppForwardingConfig;

  constructor(adminPhoneNumber: string = '917018636578') {
    this.config = {
      adminPhoneNumber,
      enabled: true,
    };
    console.log(`[WhatsApp] Simple forwarding service initialized for: ${adminPhoneNumber}`);
  }

  /**
   * Generate WhatsApp Web link for a message
   * This creates a link that opens WhatsApp Web with a pre-filled message
   */
  generateWhatsAppLink(message: string, phoneNumber: string = this.config.adminPhoneNumber): string {
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    // WhatsApp Web link format
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  }

  /**
   * Generate WhatsApp Web link for admin to contact user
   */
  generateAdminLink(userMessage: string, userPhone?: string): string {
    const formattedMessage = `New message from website:\n\n${userMessage}`;
    return this.generateWhatsAppLink(formattedMessage, this.config.adminPhoneNumber);
  }

  /**
   * Format chat message for WhatsApp
   */
  formatMessageForWhatsApp(message: WhatsAppMessage): string {
    const timestamp = message.timestamp.toLocaleString('en-IN');
    return `📨 New Chat Message\n\nFrom: ${message.from}\nTime: ${timestamp}\nSession: ${message.sessionId}\n\nMessage:\n${message.message}`;
  }

  /**
   * Create a formatted WhatsApp notification message
   */
  createNotificationMessage(
    senderName: string,
    messageText: string,
    senderEmail?: string,
    senderPhone?: string
  ): string {
    const timestamp = new Date().toLocaleString('en-IN');
    let notification = `🔔 *New Chat from Travel Shimla Website*\n\n`;
    notification += `👤 *From:* ${senderName}\n`;
    if (senderPhone) {
      notification += `📱 *Phone:* ${senderPhone}\n`;
    }
    if (senderEmail) {
      notification += `📧 *Email:* ${senderEmail}\n`;
    }
    notification += `🕐 *Time:* ${timestamp}\n\n`;
    notification += `💬 *Message:*\n${messageText}\n\n`;
    notification += `---\nReply to continue the conversation.`;
    return notification;
  }

  /**
   * Get WhatsApp Web link for admin
   */
  getAdminWhatsAppLink(): string {
    const message = 'Travel Shimla - Chat Support';
    return this.generateWhatsAppLink(message, this.config.adminPhoneNumber);
  }

  /**
   * Format phone number correctly
   */
  formatPhoneNumber(phone: string): string {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    // Ensure it starts with country code (91 for India)
    if (!cleaned.startsWith('91')) {
      return '91' + cleaned;
    }
    return cleaned;
  }

  /**
   * Validate phone number
   */
  isValidPhoneNumber(phone: string): boolean {
    const cleaned = this.formatPhoneNumber(phone);
    // Indian phone numbers should be 12 digits (91 + 10 digits)
    return cleaned.length === 12 && cleaned.startsWith('91');
  }

  /**
   * Update admin phone number
   */
  updateAdminPhoneNumber(phoneNumber: string): boolean {
    if (!this.isValidPhoneNumber(phoneNumber)) {
      console.error('[WhatsApp] Invalid phone number format');
      return false;
    }
    this.config.adminPhoneNumber = this.formatPhoneNumber(phoneNumber);
    console.log(`[WhatsApp] Admin phone number updated to: ${this.config.adminPhoneNumber}`);
    return true;
  }

  /**
   * Get current configuration
   */
  getConfig(): WhatsAppForwardingConfig {
    return { ...this.config };
  }

  /**
   * Check if service is enabled
   */
  isEnabled(): boolean {
    return this.config.enabled;
  }
}

// Export singleton instance
export const simpleWhatsAppForwarder = new SimpleWhatsAppForwarder();
