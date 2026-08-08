export interface PaymentConfirmationData {
  customerName: string;
  customerEmail: string;
  bookingId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  bookingDetails: {
    attraction: string;
    date: string;
    timeSlot: string;
    guests: number;
  };
  transactionId: string;
  paymentDate: string;
}

export const generatePaymentConfirmationEmail = (data: PaymentConfirmationData) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1B4D3E 0%, #2d6a5c 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .footer { background: #f0f0f0; padding: 15px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
        .confirmation-badge { display: inline-block; background: #4CAF50; color: white; padding: 8px 16px; border-radius: 4px; margin: 10px 0; }
        .details-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        .details-table td { padding: 10px; border-bottom: 1px solid #ddd; }
        .details-table .label { font-weight: bold; width: 40%; }
        .amount { font-size: 24px; font-weight: bold; color: #1B4D3E; }
        .button { display: inline-block; background: #1B4D3E; color: white; padding: 12px 24px; border-radius: 4px; text-decoration: none; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Payment Confirmation</h1>
          <p>Thank you for your booking with Travel Shimla!</p>
        </div>
        
        <div class="content">
          <p>Dear ${data.customerName},</p>
          
          <p>Your payment has been successfully processed. Here are your booking details:</p>
          
          <div class="confirmation-badge">✓ Payment Confirmed</div>
          
          <table class="details-table">
            <tr>
              <td class="label">Booking ID:</td>
              <td>${data.bookingId}</td>
            </tr>
            <tr>
              <td class="label">Transaction ID:</td>
              <td>${data.transactionId}</td>
            </tr>
            <tr>
              <td class="label">Payment Date:</td>
              <td>${data.paymentDate}</td>
            </tr>
            <tr>
              <td class="label">Payment Method:</td>
              <td>${data.paymentMethod}</td>
            </tr>
            <tr>
              <td class="label">Attraction:</td>
              <td>${data.bookingDetails.attraction}</td>
            </tr>
            <tr>
              <td class="label">Visit Date:</td>
              <td>${data.bookingDetails.date}</td>
            </tr>
            <tr>
              <td class="label">Time Slot:</td>
              <td>${data.bookingDetails.timeSlot}</td>
            </tr>
            <tr>
              <td class="label">Number of Guests:</td>
              <td>${data.bookingDetails.guests}</td>
            </tr>
            <tr>
              <td class="label">Total Amount:</td>
              <td class="amount">${data.currency} ${data.amount.toFixed(2)}</td>
            </tr>
          </table>
          
          <p><strong>What's Next?</strong></p>
          <ul>
            <li>You will receive a reminder 24 hours before your scheduled visit</li>
            <li>Keep your booking ID handy for check-in</li>
            <li>Check the weather forecast for your visit date</li>
            <li>Pack accordingly for the Himalayan climate</li>
          </ul>
          
          <p>If you have any questions or need to modify your booking, please contact our support team.</p>
          
          <a href="https://travelshimla.com/bookings/${data.bookingId}" class="button">View Booking Details</a>
        </div>
        
        <div class="footer">
          <p>Travel Shimla - Your Ultimate Guide to the Queen of Hills</p>
          <p>© 2026 Travel Shimla. All rights reserved.</p>
          <p>Questions? Contact us at support@travelshimla.com</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const textContent = `
Payment Confirmation

Dear ${data.customerName},

Your payment has been successfully processed. Here are your booking details:

Booking ID: ${data.bookingId}
Transaction ID: ${data.transactionId}
Payment Date: ${data.paymentDate}
Payment Method: ${data.paymentMethod}

BOOKING DETAILS:
Attraction: ${data.bookingDetails.attraction}
Visit Date: ${data.bookingDetails.date}
Time Slot: ${data.bookingDetails.timeSlot}
Number of Guests: ${data.bookingDetails.guests}

Total Amount: ${data.currency} ${data.amount.toFixed(2)}

WHAT'S NEXT:
- You will receive a reminder 24 hours before your scheduled visit
- Keep your booking ID handy for check-in
- Check the weather forecast for your visit date
- Pack accordingly for the Himalayan climate

If you have any questions or need to modify your booking, please contact our support team.

View Booking Details: https://travelshimla.com/bookings/${data.bookingId}

---
Travel Shimla - Your Ultimate Guide to the Queen of Hills
© 2026 Travel Shimla. All rights reserved.
Questions? Contact us at support@travelshimla.com
  `;

  return { htmlContent, textContent };
};
