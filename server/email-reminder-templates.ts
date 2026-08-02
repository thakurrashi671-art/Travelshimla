/**
 * Email reminder templates and delivery service
 */

export interface ReminderEmailData {
  userEmail: string;
  userName: string;
  bookingTitle: string;
  bookingDate: string;
  bookingCode: string;
  reminderType: string;
  daysUntilBooking: number;
}

/**
 * Generate reminder email HTML
 */
export function generateReminderEmailHTML(data: ReminderEmailData): string {
  const reminderMessages: Record<string, string> = {
    one_week: "Your booking is coming up in one week!",
    three_days: "Your booking is just 3 days away!",
    one_day: "Your booking is tomorrow!",
    same_day: "Your booking is today!",
  };

  const message = reminderMessages[data.reminderType] || "Your booking is coming up!";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f4f4f4;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .header {
      background: linear-gradient(135deg, #1a7a4a 0%, #2d9f6f 100%);
      color: white;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
    }
    .content {
      padding: 30px;
    }
    .greeting {
      font-size: 18px;
      margin-bottom: 20px;
      color: #1a7a4a;
      font-weight: 600;
    }
    .message {
      font-size: 16px;
      margin-bottom: 25px;
      color: #555;
    }
    .booking-details {
      background-color: #f9f9f9;
      border-left: 4px solid #1a7a4a;
      padding: 20px;
      margin: 25px 0;
      border-radius: 4px;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
      font-size: 14px;
    }
    .detail-label {
      font-weight: 600;
      color: #333;
    }
    .detail-value {
      color: #666;
    }
    .cta-button {
      display: inline-block;
      background-color: #1a7a4a;
      color: white;
      padding: 12px 30px;
      text-decoration: none;
      border-radius: 4px;
      margin: 20px 0;
      font-weight: 600;
    }
    .cta-button:hover {
      background-color: #2d9f6f;
    }
    .footer {
      background-color: #f4f4f4;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #999;
      border-top: 1px solid #ddd;
    }
    .footer-link {
      color: #1a7a4a;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏔️ Travel Shimla</h1>
      <p>Your Journey Awaits</p>
    </div>
    
    <div class="content">
      <div class="greeting">Hi ${data.userName},</div>
      
      <div class="message">
        ${message}
      </div>
      
      <p>We're excited to have you explore the beautiful hills of Shimla with us. Here are your booking details:</p>
      
      <div class="booking-details">
        <div class="detail-row">
          <span class="detail-label">Booking Title:</span>
          <span class="detail-value">${data.bookingTitle}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Booking Date:</span>
          <span class="detail-value">${data.bookingDate}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Booking Code:</span>
          <span class="detail-value">${data.bookingCode}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Days Until Booking:</span>
          <span class="detail-value">${data.daysUntilBooking}</span>
        </div>
      </div>
      
      <p>Make sure to:</p>
      <ul>
        <li>Confirm your booking details</li>
        <li>Check the weather forecast for the region</li>
        <li>Pack appropriate clothing for the altitude</li>
        <li>Arrange transportation if needed</li>
      </ul>
      
      <a href="https://travel-shimla.example.com/bookings/${data.bookingCode}" class="cta-button">View Your Booking</a>
      
      <p>If you have any questions or need to make changes to your booking, please don't hesitate to contact our support team.</p>
      
      <p>Best regards,<br><strong>Travel Shimla Team</strong></p>
    </div>
    
    <div class="footer">
      <p>© 2026 Travel Shimla. All rights reserved.</p>
      <p>
        <a href="https://travel-shimla.example.com/unsubscribe" class="footer-link">Unsubscribe</a> | 
        <a href="https://travel-shimla.example.com/preferences" class="footer-link">Notification Preferences</a>
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Generate reminder email subject
 */
export function generateReminderEmailSubject(data: ReminderEmailData): string {
  const subjects: Record<string, string> = {
    one_week: `Reminder: Your ${data.bookingTitle} booking is in 7 days`,
    three_days: `Reminder: Your ${data.bookingTitle} booking is in 3 days`,
    one_day: `Reminder: Your ${data.bookingTitle} booking is tomorrow`,
    same_day: `Reminder: Your ${data.bookingTitle} booking is today`,
  };

  return subjects[data.reminderType] || `Reminder: Your ${data.bookingTitle} booking`;
}

/**
 * Generate reminder email plain text
 */
export function generateReminderEmailText(data: ReminderEmailData): string {
  const reminderMessages: Record<string, string> = {
    one_week: "Your booking is coming up in one week!",
    three_days: "Your booking is just 3 days away!",
    one_day: "Your booking is tomorrow!",
    same_day: "Your booking is today!",
  };

  const message = reminderMessages[data.reminderType] || "Your booking is coming up!";

  return `
Hi ${data.userName},

${message}

We're excited to have you explore the beautiful hills of Shimla with us.

Booking Details:
- Title: ${data.bookingTitle}
- Date: ${data.bookingDate}
- Booking Code: ${data.bookingCode}
- Days Until Booking: ${data.daysUntilBooking}

Make sure to:
- Confirm your booking details
- Check the weather forecast for the region
- Pack appropriate clothing for the altitude
- Arrange transportation if needed

View your booking: https://travel-shimla.example.com/bookings/${data.bookingCode}

If you have any questions or need to make changes to your booking, please don't hesitate to contact our support team.

Best regards,
Travel Shimla Team

© 2026 Travel Shimla. All rights reserved.
  `;
}

/**
 * Send email reminder via Gmail
 */
export async function sendEmailReminder(data: ReminderEmailData): Promise<boolean> {
  try {
    // TODO: Implement Gmail sending
    // Use nodemailer or Gmail API
    console.log(`Sending email reminder to ${data.userEmail}`);
    console.log(`Subject: ${generateReminderEmailSubject(data)}`);
    return true;
  } catch (error) {
    console.error("Error sending email reminder:", error);
    return false;
  }
}
