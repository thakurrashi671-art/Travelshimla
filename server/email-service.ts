import nodemailer from "nodemailer";
import { generatePaymentConfirmationEmail, PaymentConfirmationData } from './email-templates/payment-confirmation';
import { generateHotelBookingConfirmationEmail, HotelBookingConfirmationData } from './email-templates/hotel-booking-confirmation';

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD,
  },
});

export interface PasswordResetEmailParams {
  recipientEmail: string;
  resetToken: string;
  resetLink: string;
  userName?: string;
}

export async function sendPasswordResetEmail(
  params: PasswordResetEmailParams
): Promise<boolean> {
  try {
    const { recipientEmail, resetToken, resetLink, userName } = params;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; background: #f5f5f5; }
            .wrapper { background: #f5f5f5; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
            .header { background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 40px 20px; text-align: center; }
            .logo { display: inline-block; margin-bottom: 15px; }
            .logo-icon { font-size: 48px; line-height: 1; }
            .header h1 { font-size: 28px; font-weight: 600; margin: 10px 0 5px 0; letter-spacing: -0.5px; }
            .header p { font-size: 14px; opacity: 0.9; }
            .content { padding: 40px 30px; }
            .greeting { font-size: 18px; font-weight: 500; margin-bottom: 20px; color: #1e3c72; }
            .message { font-size: 14px; line-height: 1.8; color: #555; margin-bottom: 30px; }
            .cta-section { text-align: center; margin: 35px 0; }
            .reset-button { display: inline-block; background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 15px 45px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px; transition: all 0.3s ease; box-shadow: 0 4px 12px rgba(42, 82, 152, 0.3); }
            .reset-button:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(42, 82, 152, 0.4); }
            .reset-button-icon { margin-right: 8px; }
            .link-section { margin: 25px 0; padding: 20px; background: #f9f9f9; border-radius: 6px; border-left: 4px solid #2a5298; }
            .link-label { font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; margin-bottom: 8px; }
            .link-text { font-size: 12px; word-break: break-all; color: #2a5298; font-family: 'Courier New', monospace; }
            .security-notice { background: linear-gradient(135deg, #fff3cd 0%, #fffbea 100%); border: 1px solid #ffc107; border-radius: 6px; padding: 15px; margin: 25px 0; }
            .security-notice-title { font-weight: 600; color: #856404; margin-bottom: 8px; font-size: 14px; }
            .security-notice-text { font-size: 13px; color: #856404; line-height: 1.6; }
            .security-list { margin: 20px 0; padding-left: 20px; }
            .security-list li { font-size: 13px; color: #555; margin: 8px 0; }
            .divider { height: 1px; background: #e0e0e0; margin: 30px 0; }
            .footer { background: #f9f9f9; padding: 25px 30px; border-top: 1px solid #e0e0e0; text-align: center; }
            .footer-text { font-size: 12px; color: #999; line-height: 1.6; }
            .footer-link { color: #2a5298; text-decoration: none; }
            .footer-link:hover { text-decoration: underline; }
            .social-links { margin: 15px 0; }
            .social-link { display: inline-block; margin: 0 8px; }
            .social-icon { width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; background: #2a5298; color: white; border-radius: 50%; text-decoration: none; font-size: 14px; }
            .expiry-badge { display: inline-block; background: #e74c3c; color: white; padding: 6px 12px; border-radius: 4px; font-size: 12px; font-weight: 600; margin-top: 10px; }
            @media (max-width: 600px) {
              .container { border-radius: 0; }
              .content { padding: 25px 20px; }
              .header { padding: 30px 20px; }
              .header h1 { font-size: 24px; }
              .reset-button { padding: 12px 35px; font-size: 14px; }
              .greeting { font-size: 16px; }
            }
          </style>
        </head>
        <body>
          <div class="wrapper">
            <div class="container">
              <!-- Header with Logo -->
              <div class="header">
                <div class="logo">
                  <div class="logo-icon">🏔️</div>
                </div>
                <h1>Travel Shimla</h1>
                <p>Password Reset Request</p>
              </div>

              <!-- Main Content -->
              <div class="content">
                <div class="greeting">
                  Hello${userName ? ` ${userName}` : ""},
                </div>

                <div class="message">
                  <p>We received a request to reset your password for your Travel Shimla account. If you didn't make this request, you can safely ignore this email and your account will remain secure.</p>
                </div>

                <!-- CTA Button -->
                <div class="cta-section">
                  <p style="font-size: 14px; color: #666; margin-bottom: 15px;">Click the button below to reset your password:</p>
                  <a href="${resetLink}" class="reset-button">
                    <span class="reset-button-icon">🔐</span>Reset Password
                  </a>
                  <div class="expiry-badge">⏱️ Expires in 1 hour</div>
                </div>

                <!-- Alternative Link -->
                <div class="link-section">
                  <div class="link-label">Or copy and paste this link:</div>
                  <div class="link-text">${resetLink}</div>
                </div>

                <!-- Security Notice -->
                <div class="security-notice">
                  <div class="security-notice-title">🛡️ Security Notice</div>
                  <div class="security-notice-text">
                    <ul class="security-list">
                      <li><strong>This link expires in 1 hour.</strong> If you don't use it within that time, you'll need to request a new password reset.</li>
                      <li><strong>Never share this link</strong> with anyone. Travel Shimla staff will never ask for your password via email.</li>
                      <li><strong>If you didn't request this reset,</strong> your account may be at risk. Change your password immediately and contact support.</li>
                    </ul>
                  </div>
                </div>

                <div class="divider"></div>

                <!-- Additional Info -->
                <div style="font-size: 13px; color: #666; line-height: 1.8;">
                  <p><strong>Need help?</strong></p>
                  <p>If you're having trouble resetting your password, please contact our support team at <a href="mailto:support@travelshimla.com" class="footer-link">support@travelshimla.com</a></p>
                </div>
              </div>

              <!-- Footer -->
              <div class="footer">
                <div class="footer-text">
                  <p>© 2026 Travel Shimla. All rights reserved.</p>
                  <p style="margin-top: 10px;">This is an automated email. Please do not reply to this message.</p>
                  <div class="social-links">
                    <a href="https://travelshimla.com" class="footer-link" style="font-size: 12px;">Visit Website</a> • 
                    <a href="https://travelshimla.com/privacy" class="footer-link" style="font-size: 12px;">Privacy Policy</a> • 
                    <a href="https://travelshimla.com/terms" class="footer-link" style="font-size: 12px;">Terms of Service</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: recipientEmail,
      subject: "🏔️ Travel Shimla - Reset Your Password",
      html: htmlContent,
      text: `
Hello${userName ? ` ${userName}` : ""},

We received a request to reset your password for your Travel Shimla account.

To reset your password, visit this link:
${resetLink}

This link will expire in 1 hour.

SECURITY NOTICE:
- Never share this link with anyone
- Travel Shimla staff will never ask for your password via email
- If you didn't request this reset, your account may be at risk

If you didn't request this reset, please ignore this email.

For help, contact: support@travelshimla.com

© 2026 Travel Shimla
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("[Email Service] Password reset email sent:", {
      messageId: info.messageId,
      to: recipientEmail,
      timestamp: new Date().toISOString(),
    });

    return true;
  } catch (error) {
    console.error("[Email Service] Failed to send password reset email:", {
      error: error instanceof Error ? error.message : String(error),
      recipientEmail: params.recipientEmail,
      timestamp: new Date().toISOString(),
    });
    return false;
  }
}

/**
 * Send payment confirmation email
 */
export const sendPaymentConfirmationEmail = async (data: PaymentConfirmationData) => {
  try {
    const { htmlContent, textContent } = generatePaymentConfirmationEmail(data);

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: data.customerEmail,
      subject: `Payment Confirmation - Booking #${data.bookingId}`,
      html: htmlContent,
      text: textContent,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log(`[Email Service] Payment confirmation email sent to ${data.customerEmail}`, result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('[Email Service] Error sending payment confirmation email:', error);
    return { success: false, error: (error as Error).message };
  }
};

/**
 * Send hotel booking confirmation email
 */
export const sendHotelBookingConfirmationEmail = async (data: HotelBookingConfirmationData) => {
  try {
    const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(data);

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: data.guestEmail,
      subject: `Hotel Booking Confirmation - ${data.confirmationNumber}`,
      html: htmlContent,
      text: textContent,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log(`[Email Service] Hotel booking confirmation email sent to ${data.guestEmail}`, result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('[Email Service] Error sending hotel booking confirmation email:', error);
    return { success: false, error: (error as Error).message };
  }
};

export async function verifyEmailService(): Promise<boolean> {
  try {
    await transporter.verify();
    console.log("[Email Service] Gmail SMTP connection verified successfully");
    return true;
  } catch (error) {
    console.error("[Email Service] Gmail SMTP verification failed:", {
      error: error instanceof Error ? error.message : String(error),
    });
    return false;
  }
}
