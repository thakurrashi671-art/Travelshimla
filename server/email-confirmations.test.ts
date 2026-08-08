import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generatePaymentConfirmationEmail, PaymentConfirmationData } from './email-templates/payment-confirmation';
import { generateHotelBookingConfirmationEmail, HotelBookingConfirmationData } from './email-templates/hotel-booking-confirmation';

describe('Email Confirmations', () => {
  describe('Payment Confirmation Email', () => {
    const mockPaymentData: PaymentConfirmationData = {
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      bookingId: 'BOOK-2026-001',
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'PhonePe',
      bookingDetails: {
        attraction: 'Christ Church',
        date: '2026-08-15',
        timeSlot: '10:00 AM - 12:00 PM',
        guests: 2,
      },
      transactionId: 'TXN-2026-12345',
      paymentDate: '2026-08-07',
    };

    it('should generate payment confirmation email with HTML content', () => {
      const { htmlContent } = generatePaymentConfirmationEmail(mockPaymentData);
      
      expect(htmlContent).toContain('Payment Confirmation');
      expect(htmlContent).toContain('BOOK-2026-001');
      expect(htmlContent).toContain('John Doe');
      expect(htmlContent).toContain('5000');
      expect(htmlContent).toContain('Christ Church');
    });

    it('should generate payment confirmation email with text content', () => {
      const { textContent } = generatePaymentConfirmationEmail(mockPaymentData);
      
      expect(textContent).toContain('Payment Confirmation');
      expect(textContent).toContain('Booking ID: BOOK-2026-001');
      expect(textContent).toContain('John Doe');
      expect(textContent).toContain('INR 5000.00');
    });

    it('should include all booking details in email', () => {
      const { htmlContent, textContent } = generatePaymentConfirmationEmail(mockPaymentData);
      
      expect(htmlContent).toContain('Christ Church');
      expect(htmlContent).toContain('2026-08-15');
      expect(htmlContent).toContain('10:00 AM - 12:00 PM');
      expect(htmlContent).toContain('2');
      
      expect(textContent).toContain('Christ Church');
      expect(textContent).toContain('2026-08-15');
    });

    it('should include transaction details', () => {
      const { htmlContent, textContent } = generatePaymentConfirmationEmail(mockPaymentData);
      
      expect(htmlContent).toContain('TXN-2026-12345');
      expect(htmlContent).toContain('PhonePe');
      expect(textContent).toContain('Transaction ID: TXN-2026-12345');
    });

    it('should include booking management link', () => {
      const { htmlContent } = generatePaymentConfirmationEmail(mockPaymentData);
      
      expect(htmlContent).toContain('View Booking Details');
      expect(htmlContent).toContain('BOOK-2026-001');
    });

    it('should format currency correctly', () => {
      const dataWithDifferentCurrency: PaymentConfirmationData = {
        ...mockPaymentData,
        currency: 'USD',
        amount: 60,
      };
      
      const { htmlContent, textContent } = generatePaymentConfirmationEmail(dataWithDifferentCurrency);
      
      expect(htmlContent).toContain('USD 60.00');
      expect(textContent).toContain('USD 60.00');
    });
  });

  describe('Hotel Booking Confirmation Email', () => {
    const mockHotelData: HotelBookingConfirmationData = {
      guestName: 'Jane Smith',
      guestEmail: 'jane@example.com',
      hotelName: 'Shimla Palace Hotel',
      confirmationNumber: 'HOTEL-2026-5678',
      checkInDate: '2026-08-20',
      checkOutDate: '2026-08-23',
      numberOfNights: 3,
      roomType: 'Deluxe Double Room',
      numberOfRooms: 1,
      totalGuests: 2,
      totalPrice: 15000,
      currency: 'INR',
      pricePerNight: 5000,
      hotelAddress: '123 Mall Road, Shimla, HP 171001',
      hotelPhone: '+91-177-2800-800',
      hotelEmail: 'info@shimlapalace.com',
      checkInTime: '2:00 PM',
      checkOutTime: '11:00 AM',
      amenities: ['Free WiFi', 'Restaurant', 'Spa', 'Parking'],
    };

    it('should generate hotel booking confirmation email with HTML content', () => {
      const { htmlContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('Hotel Booking Confirmation');
      expect(htmlContent).toContain('HOTEL-2026-5678');
      expect(htmlContent).toContain('Jane Smith');
      expect(htmlContent).toContain('Shimla Palace Hotel');
    });

    it('should generate hotel booking confirmation email with text content', () => {
      const { textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(textContent).toContain('Hotel Booking Confirmation');
      expect(textContent).toContain('Confirmation Number: HOTEL-2026-5678');
      expect(textContent).toContain('Jane Smith');
    });

    it('should include all hotel details', () => {
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('2026-08-20');
      expect(htmlContent).toContain('2026-08-23');
      expect(htmlContent).toContain('Deluxe Double Room');
      expect(htmlContent).toContain('3');
      
      expect(textContent).toContain('Check-In Date: 2026-08-20');
      expect(textContent).toContain('Check-Out Date: 2026-08-23');
    });

    it('should include pricing breakdown', () => {
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('5000');
      expect(htmlContent).toContain('15000');
      expect(textContent).toContain('INR 5000.00');
      expect(textContent).toContain('INR 15000.00');
    });

    it('should include hotel contact information', () => {
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('123 Mall Road, Shimla, HP 171001');
      expect(htmlContent).toContain('+91-177-2800-800');
      expect(htmlContent).toContain('info@shimlapalace.com');
      
      expect(textContent).toContain('123 Mall Road, Shimla, HP 171001');
    });

    it('should include all amenities', () => {
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('Free WiFi');
      expect(htmlContent).toContain('Restaurant');
      expect(htmlContent).toContain('Spa');
      expect(htmlContent).toContain('Parking');
      
      expect(textContent).toContain('Free WiFi');
      expect(textContent).toContain('Restaurant');
    });

    it('should include check-in and check-out times', () => {
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('2:00 PM');
      expect(htmlContent).toContain('11:00 AM');
      expect(textContent).toContain('2:00 PM');
    });

    it('should include booking management link', () => {
      const { htmlContent } = generateHotelBookingConfirmationEmail(mockHotelData);
      
      expect(htmlContent).toContain('Manage Your Booking');
      expect(htmlContent).toContain('HOTEL-2026-5678');
    });

    it('should handle multiple rooms', () => {
      const multiRoomData: HotelBookingConfirmationData = {
        ...mockHotelData,
        numberOfRooms: 2,
        totalGuests: 4,
      };
      
      const { htmlContent, textContent } = generateHotelBookingConfirmationEmail(multiRoomData);
      
      expect(htmlContent).toContain('2');
      expect(htmlContent).toContain('4');
      expect(textContent).toContain('Number of Rooms: 2');
    });
  });

  describe('Email Content Structure', () => {
    it('payment email should have proper HTML structure', () => {
      const data: PaymentConfirmationData = {
        customerName: 'Test User',
        customerEmail: 'test@example.com',
        bookingId: 'TEST-001',
        amount: 1000,
        currency: 'INR',
        paymentMethod: 'Card',
        bookingDetails: {
          attraction: 'Test Attraction',
          date: '2026-08-20',
          timeSlot: '10:00 AM',
          guests: 1,
        },
        transactionId: 'TXN-001',
        paymentDate: '2026-08-07',
      };
      
      const { htmlContent } = generatePaymentConfirmationEmail(data);
      
      expect(htmlContent).toContain('<!DOCTYPE html>');
      expect(htmlContent).toContain('</html>');
      expect(htmlContent).toContain('<style>');
      expect(htmlContent).toContain('</style>');
    });

    it('hotel email should have proper HTML structure', () => {
      const data: HotelBookingConfirmationData = {
        guestName: 'Test Guest',
        guestEmail: 'test@example.com',
        hotelName: 'Test Hotel',
        confirmationNumber: 'TEST-001',
        checkInDate: '2026-08-20',
        checkOutDate: '2026-08-22',
        numberOfNights: 2,
        roomType: 'Standard',
        numberOfRooms: 1,
        totalGuests: 1,
        totalPrice: 5000,
        currency: 'INR',
        pricePerNight: 2500,
        hotelAddress: 'Test Address',
        hotelPhone: '123-456-7890',
        hotelEmail: 'hotel@test.com',
        checkInTime: '2:00 PM',
        checkOutTime: '11:00 AM',
        amenities: ['WiFi'],
      };
      
      const { htmlContent } = generateHotelBookingConfirmationEmail(data);
      
      expect(htmlContent).toContain('<!DOCTYPE html>');
      expect(htmlContent).toContain('</html>');
      expect(htmlContent).toContain('<style>');
    });
  });
});
