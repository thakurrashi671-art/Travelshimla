import express, { Express } from "express";
import Stripe from "stripe";
import { updateOrderStatus, addOrderItems, clearCart, deleteHotelBooking, deleteItineraryBooking, clearUserItineraryBookings } from "../db";
import { sendHotelBookingConfirmationEmail, sendPaymentConfirmationEmail } from "../email-service";

export function parseMetadataIds(rawIds?: string): number[] {
  if (!rawIds) return [];

  return rawIds
    .split(",")
    .map((id) => Number.parseInt(id, 10))
    .filter((id) => Number.isSafeInteger(id) && id > 0);
}

export function registerStripeWebhook(app: Express) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

  // Stripe webhook endpoint - must be registered BEFORE express.json()
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req, res) => {
      const sig = req.headers["stripe-signature"] as string;

      let event: Stripe.Event;

      try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } catch (error) {
        console.error("[Webhook] Signature verification failed:", error);
        return res.status(400).send(`Webhook Error: ${error}`);
      }

      console.log(`[Webhook] Event received: ${event.type} (${event.id})`);

      // Handle test events for verification
      if (event.id.startsWith("evt_test_")) {
        console.log("[Webhook] Test event detected, returning verification response");
        return res.json({ verified: true, test: true });
      }

      try {
        if (event.type === "checkout.session.completed") {
          const session = event.data.object as Stripe.Checkout.Session;
          const userId = parseInt(session.metadata?.userId || "0");
          const shippingAddress = session.metadata?.shippingAddress || "";

          if (!userId) {
            console.error("No userId in session metadata");
            return res.status(400).send("Missing userId");
          }

          console.log(`[Webhook] Processing checkout.session.completed for user ${userId}, session ${session.id}`);

          // Parse line items to separate products, hotels, and itineraries
          const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
          const orderItems: Array<{
            productId: number;
            productName: string;
            price: number;
            quantity: number;
          }> = [];
          const hotelBookingIds = parseMetadataIds(session.metadata?.hotelBookingIds);
          const itineraryBookingIds = parseMetadataIds(session.metadata?.itineraryBookingIds);
          const hotelBookingsToConfirm: Array<any> = [];

          if (hotelBookingIds.length > 0) {
            const { getHotelBookingById } = await import("../db");
            for (const bookingId of hotelBookingIds) {
              const booking = await getHotelBookingById(bookingId);
              if (booking && booking.userId === userId) {
                hotelBookingsToConfirm.push(booking);
              }
            }
          }

          for (const item of lineItems.data) {
            const productName = item.description || item.price?.product?.toString() || "Product";

            // Check if this is a hotel booking (contains hotel name and night pattern)
            if (productName.includes("(") && productName.includes("night")) {
              // This is a hotel booking - will be cleaned up separately
              continue;
            }

            // Check if this is an itinerary booking (contains duration pattern like "Days")
            if (productName.includes("(") && productName.includes("Day")) {
              // This is an itinerary booking - will be cleaned up separately
              continue;
            }

            // Regular product
            if (item.price?.product) {
              orderItems.push({
                productId: parseInt(item.price.product.toString()),
                productName: productName,
                price: item.price.unit_amount || 0,
                quantity: item.quantity || 1,
              });
            }
          }

          // Create order
          const totalAmount = session.amount_total || 0;
          const itemCount = lineItems.data.length;

          // Insert order and items
          const orderResult = await insertOrder(userId, totalAmount, itemCount, shippingAddress, session.id);

          if (orderResult) {
            // Add order items
            if (orderItems.length > 0) {
              await addOrderItems(orderResult, orderItems);
            }

            // Clear cart for this user
            await clearCart(userId);

            // Delete hotel bookings (they're now part of the order)
            if (hotelBookingIds.length > 0) {
              for (const bookingId of hotelBookingIds) {
                await deleteHotelBooking(bookingId);
              }
            }

            // Clear all itinerary bookings for this user (they're now part of the order)
            await clearUserItineraryBookings(userId);

            // Update order status to completed
            await updateOrderStatus(orderResult, "completed", session.id);

            const customerEmail = session.customer_details?.email || session.customer_email;
            const customerName = session.metadata?.customerName || session.customer_details?.name || "Guest";
            const paymentDate = new Date().toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            });

            const confirmationDeliveries: Promise<unknown>[] = [];
            if (customerEmail) {
              confirmationDeliveries.push(
                sendPaymentConfirmationEmail({
                  customerName,
                  customerEmail,
                  bookingId: String(orderResult),
                  amount: (session.amount_total || 0) / 100,
                  currency: (session.currency || "inr").toUpperCase(),
                  paymentMethod: "Stripe Checkout",
                  bookingDetails: {
                    attraction: lineItems.data.map((item) => item.description || "Travel Shimla booking").join(", "),
                    date: paymentDate,
                    timeSlot: "Online checkout",
                    guests: Math.max(itemCount, 1),
                  },
                  transactionId: session.payment_intent?.toString() || session.id,
                  paymentDate,
                })
              );

              for (const booking of hotelBookingsToConfirm) {
                confirmationDeliveries.push(
                  sendHotelBookingConfirmationEmail({
                    guestName: customerName,
                    guestEmail: customerEmail,
                    hotelName: booking.hotelName,
                    confirmationNumber: `TSH-${orderResult}-${booking.id}`,
                    checkInDate: booking.checkInDate?.toLocaleDateString("en-IN") || "To be confirmed",
                    checkOutDate: booking.checkOutDate?.toLocaleDateString("en-IN") || "To be confirmed",
                    numberOfNights: booking.nights,
                    roomType: `${booking.itineraryType} itinerary stay`,
                    numberOfRooms: 1,
                    totalGuests: 1,
                    totalPrice: booking.totalPrice,
                    currency: "INR",
                    pricePerNight: booking.pricePerNight,
                    hotelAddress: "Provided by the hotel after confirmation",
                    hotelPhone: "Contact Travel Shimla support for assistance",
                    hotelEmail: "support@travelshimla.com",
                    checkInTime: "To be confirmed",
                    checkOutTime: "To be confirmed",
                    amenities: [],
                  })
                );
              }
            }

            if (confirmationDeliveries.length > 0) {
              const deliveryResults = await Promise.allSettled(confirmationDeliveries);
              const failedDeliveries = deliveryResults.filter((result) => result.status === "rejected");
              if (failedDeliveries.length > 0) {
                console.error(`[Webhook] ${failedDeliveries.length} confirmation email delivery attempt(s) failed for order ${orderResult}`);
              }
            }

            console.log(`[Webhook] Order ${orderResult} completed for user ${userId}`);
          }
        }

        console.log(`[Webhook] Event ${event.type} processed successfully`);
        res.json({ received: true });
      } catch (error) {
        console.error("[Webhook] Processing error:", error);
        res.status(500).send("Webhook processing failed");
      }
    }
  );
}

async function insertOrder(
  userId: number,
  totalAmount: number,
  itemCount: number,
  shippingAddress: string,
  stripePaymentIntentId: string
): Promise<number | null> {
  try {
    const { createOrder } = await import("../db");
    const result = await createOrder(userId, totalAmount, itemCount, shippingAddress);
    // Extract ID from result if it's an object
    if (typeof result === "object" && result !== null && "insertId" in result) {
      const orderId = (result as any).insertId;
      console.log(`[Webhook] Order created: ${orderId}`);
      return orderId;
    }
    if (typeof result === "number") {
      console.log(`[Webhook] Order created: ${result}`);
      return result;
    }
    return null;
  } catch (error) {
    console.error("[Webhook] Failed to insert order:", error);
    return null;
  }
}
