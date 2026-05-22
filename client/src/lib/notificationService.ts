import { trpc } from "@/lib/trpc";

export type NotificationType = "info" | "success" | "warning" | "error" | "promotional" | "booking" | "alert";

export interface NotificationPayload {
  userId?: number;
  title: string;
  message: string;
  type?: NotificationType;
  actionUrl?: string;
  actionText?: string;
  expiresAt?: Date;
}

export async function sendNotification(payload: NotificationPayload) {
  try {
    const response = await fetch("/api/trpc/notifications.create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        json: payload,
      }),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to send notification");
    }

    return await response.json();
  } catch (error) {
    console.error("Error sending notification:", error);
    throw error;
  }
}

// Predefined notification templates
export const notificationTemplates = {
  signupSuccess: (name: string): NotificationPayload => ({
    title: "Welcome to Travel Shimla!",
    message: `Hi ${name}, your sign-up was successful. We'll contact you soon with personalized travel recommendations.`,
    type: "success",
    actionText: "Explore Itineraries",
    actionUrl: "/#itineraries",
  }),

  bookingConfirmation: (packageName: string, bookingId: string): NotificationPayload => ({
    title: "Booking Confirmed!",
    message: `Your ${packageName} package has been confirmed. Booking ID: ${bookingId}`,
    type: "booking",
    actionText: "View Booking",
    actionUrl: `/booking/${bookingId}`,
  }),

  promotionalOffer: (offerTitle: string, discount: number): NotificationPayload => ({
    title: "Special Offer!",
    message: `Get ${discount}% off on ${offerTitle}. Limited time offer!`,
    type: "promotional",
    actionText: "Claim Offer",
    actionUrl: "/#itineraries",
  }),

  weatherAlert: (location: string, warning: string): NotificationPayload => ({
    title: `Weather Alert - ${location}`,
    message: warning,
    type: "alert",
  }),

  travelTip: (tip: string): NotificationPayload => ({
    title: "Travel Tip",
    message: tip,
    type: "info",
  }),

  loginSuccess: (userName: string): NotificationPayload => ({
    title: "Login Successful",
    message: `Welcome back, ${userName}!`,
    type: "success",
  }),
};
