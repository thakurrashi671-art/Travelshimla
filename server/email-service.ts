import nodemailer from "nodemailer";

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
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #2a5298; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
            .warning { background: #fff3cd; border: 1px solid #ffc107; padding: 10px; border-radius: 5px; margin: 15px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏔️ Travel Shimla - Password Reset</h1>
            </div>
            <div class="content">
              <p>Hello${userName ? ` ${userName}` : ""},</p>
              
              <p>We received a request to reset your password for your Travel Shimla account. If you didn't make this request, you can safely ignore this email.</p>
              
              <p><strong>To reset your password, click the button below:</strong></p>
              
              <center>
                <a href="${resetLink}" class="button">Reset Password</a>
              </center>
              
              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; background: #f0f0f0; padding: 10px; border-radius: 5px; font-size: 12px;">
                ${resetLink}
              </p>
              
              <div class="warning">
                <strong>⚠️ Security Notice:</strong> This link will expire in 1 hour. If you don't use it within that time, you'll need to request a new password reset.
              </div>
              
              <p><strong>For your security:</strong></p>
              <ul>
                <li>Never share this link with anyone</li>
                <li>Travel Shimla will never ask for your password via email</li>
                <li>If you didn't request this reset, your account may be compromised - change your password immediately</li>
              </ul>
              
              <div class="footer">
                <p>© 2026 Travel Shimla. All rights reserved.</p>
                <p>This is an automated email. Please do not reply to this message.</p>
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

If you didn't request this reset, please ignore this email.

For security reasons, never share this link with anyone.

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
