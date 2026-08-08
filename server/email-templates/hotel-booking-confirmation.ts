export interface HotelBookingConfirmationData {
  guestName: string;
  guestEmail: string;
  hotelName: string;
  confirmationNumber: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfNights: number;
  roomType: string;
  numberOfRooms: number;
  totalGuests: number;
  totalPrice: number;
  currency: string;
  pricePerNight: number;
  hotelAddress: string;
  hotelPhone: string;
  hotelEmail: string;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
}

export const generateHotelBookingConfirmationEmail = (data: HotelBookingConfirmationData) => {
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
        .confirmation-badge { display: inline-block; background: #4CAF50; color: white; padding: 8px 16px; border-radius: 4px; margin: 10px 0; font-weight: bold; }
        .details-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        .details-table td { padding: 10px; border-bottom: 1px solid #ddd; }
        .details-table .label { font-weight: bold; width: 40%; background: #f0f0f0; }
        .price-section { background: #e8f5e9; padding: 15px; border-radius: 4px; margin: 15px 0; }
        .total-price { font-size: 24px; font-weight: bold; color: #1B4D3E; }
        .amenities-list { list-style: none; padding: 0; }
        .amenities-list li { padding: 5px 0; }
        .amenities-list li:before { content: "✓ "; color: #4CAF50; font-weight: bold; }
        .button { display: inline-block; background: #1B4D3E; color: white; padding: 12px 24px; border-radius: 4px; text-decoration: none; margin: 10px 0; }
        .hotel-info { background: #f5f5f5; padding: 15px; border-left: 4px solid #1B4D3E; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Hotel Booking Confirmation</h1>
          <p>Your reservation at ${data.hotelName}</p>
        </div>
        
        <div class="content">
          <p>Dear ${data.guestName},</p>
          
          <p>Thank you for booking with us! Your reservation has been confirmed.</p>
          
          <div class="confirmation-badge">✓ Booking Confirmed</div>
          
          <table class="details-table">
            <tr>
              <td class="label">Confirmation Number:</td>
              <td><strong>${data.confirmationNumber}</strong></td>
            </tr>
            <tr>
              <td class="label">Hotel:</td>
              <td>${data.hotelName}</td>
            </tr>
            <tr>
              <td class="label">Check-In Date:</td>
              <td>${data.checkInDate} (${data.checkInTime})</td>
            </tr>
            <tr>
              <td class="label">Check-Out Date:</td>
              <td>${data.checkOutDate} (${data.checkOutTime})</td>
            </tr>
            <tr>
              <td class="label">Number of Nights:</td>
              <td>${data.numberOfNights}</td>
            </tr>
            <tr>
              <td class="label">Room Type:</td>
              <td>${data.roomType}</td>
            </tr>
            <tr>
              <td class="label">Number of Rooms:</td>
              <td>${data.numberOfRooms}</td>
            </tr>
            <tr>
              <td class="label">Total Guests:</td>
              <td>${data.totalGuests}</td>
            </tr>
          </table>
          
          <div class="price-section">
            <p><strong>Price Breakdown:</strong></p>
            <table class="details-table">
              <tr>
                <td class="label">Price per Night:</td>
                <td>${data.currency} ${data.pricePerNight.toFixed(2)}</td>
              </tr>
              <tr>
                <td class="label">Number of Nights:</td>
                <td>${data.numberOfNights}</td>
              </tr>
              <tr>
                <td class="label">Total Price:</td>
                <td class="total-price">${data.currency} ${data.totalPrice.toFixed(2)}</td>
              </tr>
            </table>
          </div>
          
          <div class="hotel-info">
            <h3>${data.hotelName}</h3>
            <p><strong>Address:</strong> ${data.hotelAddress}</p>
            <p><strong>Phone:</strong> ${data.hotelPhone}</p>
            <p><strong>Email:</strong> ${data.hotelEmail}</p>
          </div>
          
          <p><strong>Hotel Amenities:</strong></p>
          <ul class="amenities-list">
            ${data.amenities.map(amenity => `<li>${amenity}</li>`).join('')}
          </ul>
          
          <p><strong>Important Information:</strong></p>
          <ul>
            <li>Please arrive 15 minutes before check-in time</li>
            <li>Valid ID is required at check-in</li>
            <li>Cancellation policy: Free cancellation up to 48 hours before check-in</li>
            <li>Late checkout may be available upon request (subject to availability)</li>
          </ul>
          
          <a href="https://travelshimla.com/bookings/${data.confirmationNumber}" class="button">Manage Your Booking</a>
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
Hotel Booking Confirmation

Dear ${data.guestName},

Thank you for booking with us! Your reservation has been confirmed.

CONFIRMATION DETAILS:
Confirmation Number: ${data.confirmationNumber}
Hotel: ${data.hotelName}
Check-In Date: ${data.checkInDate} (${data.checkInTime})
Check-Out Date: ${data.checkOutDate} (${data.checkOutTime})
Number of Nights: ${data.numberOfNights}
Room Type: ${data.roomType}
Number of Rooms: ${data.numberOfRooms}
Total Guests: ${data.totalGuests}

PRICE BREAKDOWN:
Price per Night: ${data.currency} ${data.pricePerNight.toFixed(2)}
Number of Nights: ${data.numberOfNights}
Total Price: ${data.currency} ${data.totalPrice.toFixed(2)}

HOTEL INFORMATION:
${data.hotelName}
Address: ${data.hotelAddress}
Phone: ${data.hotelPhone}
Email: ${data.hotelEmail}

AMENITIES:
${data.amenities.map(amenity => `• ${amenity}`).join('\n')}

IMPORTANT INFORMATION:
- Please arrive 15 minutes before check-in time
- Valid ID is required at check-in
- Cancellation policy: Free cancellation up to 48 hours before check-in
- Late checkout may be available upon request (subject to availability)

Manage Your Booking: https://travelshimla.com/bookings/${data.confirmationNumber}

---
Travel Shimla - Your Ultimate Guide to the Queen of Hills
© 2026 Travel Shimla. All rights reserved.
Questions? Contact us at support@travelshimla.com
  `;

  return { htmlContent, textContent };
};
