/**
 * WhatsApp Integration Configuration
 * Manages WhatsApp API credentials and configuration
 */

export interface WhatsAppConfig {
  phoneNumber: string; // Business phone number (with country code, e.g., 917018636578)
  accessToken?: string; // WhatsApp Business API access token
  phoneNumberId?: string; // WhatsApp Phone Number ID
  businessAccountId?: string; // WhatsApp Business Account ID
  webhookVerifyToken?: string; // Webhook verification token
  enabled: boolean;
}

/**
 * WhatsApp Configuration Manager
 */
export class WhatsAppConfigManager {
  private config: WhatsAppConfig;

  constructor() {
    this.config = {
      phoneNumber: process.env.WHATSAPP_PHONE_NUMBER || '917018636578',
      accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
      phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
      businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
      webhookVerifyToken: process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN || 'travel_shimla_webhook_token',
      enabled: process.env.WHATSAPP_ENABLED === 'true',
    };

    this.validateConfig();
  }

  /**
   * Validate WhatsApp configuration
   */
  private validateConfig(): void {
    if (this.config.enabled) {
      if (!this.config.accessToken) {
        console.warn('[WhatsApp] Access token not configured. WhatsApp integration disabled.');
        this.config.enabled = false;
      }

      if (!this.config.phoneNumberId) {
        console.warn('[WhatsApp] Phone Number ID not configured. WhatsApp integration disabled.');
        this.config.enabled = false;
      }

      if (this.config.enabled) {
        console.log('[WhatsApp] Configuration validated successfully');
      }
    } else {
      console.log('[WhatsApp] Integration disabled or not fully configured');
    }
  }

  /**
   * Get WhatsApp configuration
   */
  getConfig(): WhatsAppConfig {
    return { ...this.config };
  }

  /**
   * Update WhatsApp configuration
   */
  updateConfig(updates: Partial<WhatsAppConfig>): void {
    this.config = { ...this.config, ...updates };
    this.validateConfig();
    console.log('[WhatsApp] Configuration updated');
  }

  /**
   * Check if WhatsApp integration is enabled
   */
  isEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Get WhatsApp API endpoint
   */
  getApiEndpoint(): string {
    return `https://graph.instagram.com/v18.0/${this.config.phoneNumberId}/messages`;
  }

  /**
   * Get WhatsApp webhook endpoint
   */
  getWebhookEndpoint(): string {
    return '/api/whatsapp/webhook';
  }

  /**
   * Format phone number for WhatsApp API
   */
  formatPhoneNumber(phoneNumber: string): string {
    // Remove all non-digit characters
    const cleaned = phoneNumber.replace(/\D/g, '');
    // Ensure it starts with country code
    if (!cleaned.startsWith('91')) {
      return '91' + cleaned;
    }
    return cleaned;
  }

  /**
   * Verify webhook token
   */
  verifyWebhookToken(token: string): boolean {
    return token === this.config.webhookVerifyToken;
  }
}

// Export singleton instance
export const whatsappConfigManager = new WhatsAppConfigManager();
