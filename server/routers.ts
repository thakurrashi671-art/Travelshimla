import z from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { sdk } from "./_core/sdk";
import { createSignup, getAllSignups, createEmailLogin, getEmailLoginByEmail, verifyPassword, createNotification, getNotifications, markNotificationAsRead, deleteNotification, createAuthCredential, getAuthCredentialByEmail, getAuthCredentialByPhone, createEmailUser, getUserByOpenId, getNotificationById, getNotificationPreferences, createNotificationPreferences, updateNotificationPreferences, isNotificationTypeEnabled, addFavoriteItinerary, getFavoriteItineraries, removeFavoriteItinerary, isFavoriteItinerary, addFavoriteHotel, getFavoriteHotels, removeFavoriteHotel, isFavoriteHotel } from "./db";
import { requestPasswordReset } from "./password-reset";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    requestPasswordReset: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await requestPasswordReset(input.email);
          return result;
        } catch (error) {
          console.error("Password reset error:", error);
          throw new Error("Failed to process password reset request");
        }
      }),
  }),

  signup: router({
    create: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email is required"),
        phone: z.string().optional(),
        preferredDestination: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await createSignup(input);
          return {
            success: true,
            message: "Sign-up successful! We'll contact you soon.",
            data: result,
          };
        } catch (error) {
          console.error("Sign-up error:", error);
          throw new Error("Failed to process sign-up");
        }
      }),
    list: publicProcedure.query(async () => {
      const signups = await getAllSignups();
      return signups;
    }),
  }),

  notification: router({
    list: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      try {
        const notifications = await getNotifications(ctx.user.id);
        return notifications;
      } catch (error) {
        console.error("Fetch notifications error:", error);
        throw new Error("Failed to fetch notifications");
      }
    }),
    create: publicProcedure
      .input(z.object({
        title: z.string(),
        message: z.string(),
        type: z.enum(["info", "success", "warning", "error", "promotional", "booking", "alert"]).default("info"),
        actionUrl: z.string().optional(),
        actionText: z.string().optional(),
        expiresAt: z.date().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          // Check if notification type is enabled for this user
          const isEnabled = await isNotificationTypeEnabled(ctx.user.id, input.type);
          if (!isEnabled) {
            return {
              success: false,
              message: "Notification type is disabled in your preferences",
              data: null,
            };
          }

          const result = await createNotification({
            userId: ctx.user.id,
            title: input.title,
            message: input.message,
            type: input.type,
            isRead: 0,
            actionUrl: input.actionUrl,
            actionText: input.actionText,
            expiresAt: input.expiresAt,
          });
          return {
            success: true,
            data: result,
          };
        } catch (error) {
          console.error("Create notification error:", error);
          throw new Error("Failed to create notification");
        }
      }),
    markAsRead: publicProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          // Verify ownership
          const notification = await getNotificationById(input.notificationId);
          if (!notification || notification.userId !== ctx.user.id) {
            throw new Error("Notification not found or unauthorized");
          }
          await markNotificationAsRead(input.notificationId);
          return { success: true };
        } catch (error) {
          console.error("Mark notification as read error:", error);
          throw new Error("Failed to mark notification as read");
        }
      }),
    delete: publicProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          // Verify ownership
          const notification = await getNotificationById(input.notificationId);
          if (!notification || notification.userId !== ctx.user.id) {
            throw new Error("Notification not found or unauthorized");
          }
          await deleteNotification(input.notificationId);
          return { success: true };
        } catch (error) {
          console.error("Delete notification error:", error);
          throw new Error("Failed to delete notification");
        }
      }),
    preferences: router({
      get: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          let prefs = await getNotificationPreferences(ctx.user.id);
          if (!prefs) {
            prefs = await createNotificationPreferences(ctx.user.id);
          }
          return prefs;
        } catch (error) {
          console.error("Get notification preferences error:", error);
          throw new Error("Failed to fetch notification preferences");
        }
      }),
      update: publicProcedure
        .input(z.object({
          infoEnabled: z.number().optional(),
          successEnabled: z.number().optional(),
          warningEnabled: z.number().optional(),
          errorEnabled: z.number().optional(),
          promotionalEnabled: z.number().optional(),
          bookingEnabled: z.number().optional(),
          alertEnabled: z.number().optional(),
          emailNotificationsEnabled: z.number().optional(),
        }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const updated = await updateNotificationPreferences(ctx.user.id, input);
            return {
              success: true,
              data: updated,
            };
          } catch (error) {
            console.error("Update notification preferences error:", error);
            throw new Error("Failed to update notification preferences");
          }
        }),
    }),
  }),

  emailAuth: router({
    login: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        password: z.string().optional(),
        phone: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          // Passwordless authentication using email + phone
          const credential = await getAuthCredentialByEmail(input.email);
          if (!credential) {
            throw new Error("Email not found. Please sign up first.");
          }

          // Get user and verify phone number
          let user = await getUserByOpenId(credential.userId.toString());
          if (!user) {
            throw new Error("User not found");
          }

          // Verify phone number matches
          if (user.phone !== input.phone) {
            throw new Error("Invalid email or phone number");
          }

          // Create session token
          const sessionToken = await sdk.createSessionToken(user?.openId || "");
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

          return {
            success: true,
            message: "Login successful!",
            data: { userId: user.id, email: user.email },
          };
        } catch (error) {
          console.error("Email login error:", error);
          throw new Error(error instanceof Error ? error.message : "Login failed");
        }
      }),

    signup: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        password: z.string().optional(),
        phone: z.string().min(10, "Phone number must be at least 10 digits"),
        name: z.string().min(1, "Name is required"),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          // Check if email already exists
          const existing = await getAuthCredentialByEmail(input.email);
          if (existing) {
            throw new Error("Email already registered");
          }

          // Check if phone already exists
          const phoneExists = await getAuthCredentialByPhone(input.phone);
          if (phoneExists) {
            throw new Error("Phone number already registered");
          }

          // Create user first
          const user = await createEmailUser({
            name: input.name,
            email: input.email,
            phone: input.phone,
          });

          // Create auth credential
          if (!user) throw new Error("Failed to create user");
          // Passwordless authentication - use empty password hash
          await createAuthCredential({
            userId: user.id,
            email: input.email,
            phone: input.phone,
            passwordHash: "",
          });

          // Create session token
          const sessionToken = await sdk.createSessionToken(user.openId || "");
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

          return {
            success: true,
            message: "Account created successfully! You are now logged in.",
            data: { userId: user.id, email: user.email || "" },
          };
        } catch (error) {
          console.error("Email signup error:", error);
          throw new Error(error instanceof Error ? error.message : "Signup failed");
        }
      }),
    register: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        name: z.string().min(1, "Name is required"),
      }))
      .mutation(async ({ input }) => {
        try {
          // Check if email already exists
          const existing = await getEmailLoginByEmail(input.email);
          if (existing) {
            throw new Error("Email already registered");
          }

          // For now, create a temporary user entry
          // In production, you'd create a proper user record first
          const result = await createEmailLogin({
            userId: 0, // Placeholder - would be set to actual user ID
            email: input.email,
            passwordHash: input.password,
          });

          return {
            success: true,
            message: "Registration successful! Please log in.",
            data: result,
          };
        } catch (error) {
          console.error("Email registration error:", error);
          throw new Error(error instanceof Error ? error.message : "Registration failed");
        }
      }),
  }),

  // E-Commerce Routers
  products: router({
    list: publicProcedure
      .input(z.object({
        limit: z.number().default(50),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        const { getAllProducts } = await import("./db");
        return await getAllProducts(input.limit, input.offset);
      }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const { getProductById } = await import("./db");
        const product = await getProductById(input.id);
        if (!product) throw new Error("Product not found");
        return product;
      }),
    getByCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        const { getProductsByCategory } = await import("./db");
        return await getProductsByCategory(input.category);
      }),
  }),

  cart: router({
    getItems: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { getCartItems } = await import("./db");
      return await getCartItems(ctx.user.id);
    }),
    addItem: publicProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        const { addToCart } = await import("./db");
        return await addToCart(ctx.user.id, input.productId, input.quantity);
      }),
    updateItem: publicProcedure
      .input(z.object({
        cartItemId: z.number(),
        quantity: z.number().min(0),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        const { updateCartItem } = await import("./db");
        return await updateCartItem(input.cartItemId, input.quantity);
      }),
    removeItem: publicProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        const { removeFromCart } = await import("./db");
        return await removeFromCart(input.cartItemId);
      }),
    clear: publicProcedure.mutation(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { clearCart } = await import("./db");
      return await clearCart(ctx.user.id);
    }),
  }),

  orders: router({
    getOrders: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      const { getUserOrders } = await import("./db");
      return await getUserOrders(ctx.user.id);
    }),
    getOrderDetails: publicProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        const { getOrderById, getOrderItems } = await import("./db");
        const order = await getOrderById(input.orderId);
        if (!order || order.userId !== ctx.user.id) throw new Error("Order not found");
        const items = await getOrderItems(input.orderId);
        return { order, items };
      }),
  }),

  // Stripe Checkout Router
  checkout: router({
    createSession: publicProcedure
      .input(z.object({
        cartItems: z.array(z.object({
          productId: z.number(),
          productName: z.string(),
          price: z.number(),
          quantity: z.number(),
        })),
        hotelBookingIds: z.array(z.number()).optional(),
        itineraryBookingIds: z.array(z.number()).optional(),
        shippingAddress: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");

        try {
          // Import Stripe
          const stripeModule = await import("stripe");
          const Stripe = stripeModule.default || stripeModule;
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

          // Get hotel bookings if provided
          let hotelLineItems: any[] = [];
          if (input.hotelBookingIds && input.hotelBookingIds.length > 0) {
            const { getHotelBookingById } = await import("./db");
            for (const bookingId of input.hotelBookingIds) {
              const booking = await getHotelBookingById(bookingId);
              if (booking) {
                hotelLineItems.push({
                  price_data: {
                    currency: "inr",
                    product_data: {
                      name: `${booking.hotelName} (${booking.nights} night(s))`,
                    },
                    unit_amount: booking.totalPrice,
                  },
                  quantity: 1,
                });
              }
            }
          }

          // Get itinerary bookings if provided
          let itineraryLineItems: any[] = [];
          if (input.itineraryBookingIds && input.itineraryBookingIds.length > 0) {
            const { getItineraryBookingById } = await import("./db");
            for (const bookingId of input.itineraryBookingIds) {
              const booking = await getItineraryBookingById(bookingId);
              if (booking) {
                itineraryLineItems.push({
                  price_data: {
                    currency: "inr",
                    product_data: {
                      name: `${booking.itineraryName} (${booking.duration})`,
                    },
                    unit_amount: booking.price,
                  },
                  quantity: 1,
                });
              }
            }
          }

          // Create checkout session
          const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: [
              ...input.cartItems.map((item) => ({
                price_data: {
                  currency: "inr",
                  product_data: {
                    name: item.productName,
                  },
                  unit_amount: item.price,
                },
                quantity: item.quantity,
              })),
              ...hotelLineItems,
              ...itineraryLineItems,
            ],
            mode: "payment",
            success_url: `${ctx.req.headers.origin}/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${ctx.req.headers.origin}/cart`,
            customer_email: ctx.user.email || undefined,
            metadata: {
              userId: ctx.user.id.toString(),
              customerName: ctx.user.name || "Guest",
              shippingAddress: input.shippingAddress || "",
            },
          });

          return {
            success: true,
            sessionId: session.id,
            url: session.url,
            itineraryBookingIds: input.itineraryBookingIds || [],
          };
        } catch (error) {
          console.error("Stripe checkout error:", error);
          throw new Error(
            error instanceof Error ? error.message : "Failed to create checkout session"
          );
        }
      }),

    getSession: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        try {
          const stripeModule = await import("stripe");
          const Stripe = stripeModule.default || stripeModule;
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

          const session = await stripe.checkout.sessions.retrieve(input.sessionId);
          return {
            success: true,
            status: session.payment_status,
            amountTotal: session.amount_total,
            currency: session.currency,
          };
        } catch (error) {
          console.error("Stripe session retrieval error:", error);
          throw new Error("Failed to retrieve session");
        }
      }),
  }),
  hotelBookings: router({
    addBooking: publicProcedure
      .input(z.object({
        hotelName: z.string().min(1),
        pricePerNight: z.number().positive(),
        nights: z.number().positive(),
        itineraryType: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { addHotelBooking } = await import("./db");
          const booking = await addHotelBooking({
            userId: ctx.user.id,
            hotelName: input.hotelName,
            pricePerNight: input.pricePerNight,
            nights: input.nights,
            totalPrice: input.pricePerNight * input.nights,
            itineraryType: input.itineraryType,
          });
          return { success: true };
        } catch (error) {
          console.error("Hotel booking error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to add hotel booking");
        }
      }),
    getBookings: publicProcedure
      .query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { getUserHotelBookings } = await import("./db");
          const bookings = await getUserHotelBookings(ctx.user.id);
          return bookings;
        } catch (error) {
          console.error("Get bookings error:", error);
          throw new Error("Failed to get bookings");
        }
      }),
    deleteBooking: publicProcedure
      .input(z.object({ bookingId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { deleteHotelBooking, getHotelBookingById } = await import("./db");
          const booking = await getHotelBookingById(input.bookingId);
          if (!booking || booking.userId !== ctx.user.id) {
            throw new Error("Booking not found or unauthorized");
          }
          await deleteHotelBooking(input.bookingId);
          return { success: true };
        } catch (error) {
          console.error("Delete booking error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to delete booking");
        }
      }),
  }),
  itineraryBookings: router({
    addBooking: publicProcedure
      .input(z.object({
        itineraryName: z.string().min(1),
        itineraryType: z.string().min(1),
        price: z.number().positive(),
        duration: z.string().min(1),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { addItineraryBooking } = await import("./db");
          await addItineraryBooking({
            userId: ctx.user.id,
            itineraryName: input.itineraryName,
            itineraryType: input.itineraryType,
            price: input.price,
            duration: input.duration,
            description: input.description,
          });
          return { success: true };
        } catch (error) {
          console.error("Itinerary booking error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to add itinerary booking");
        }
      }),
    getBookings: publicProcedure
      .query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { getUserItineraryBookings } = await import("./db");
          const bookings = await getUserItineraryBookings(ctx.user.id);
          return bookings;
        } catch (error) {
          console.error("Get itinerary bookings error:", error);
          throw new Error("Failed to get itinerary bookings");
        }
      }),
    deleteBooking: publicProcedure
      .input(z.object({ bookingId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { deleteItineraryBooking, getItineraryBookingById } = await import("./db");
          const booking = await getItineraryBookingById(input.bookingId);
          if (!booking || booking.userId !== ctx.user.id) {
            throw new Error("Booking not found or unauthorized");
          }
          await deleteItineraryBooking(input.bookingId);
          return { success: true };
        } catch (error) {
          console.error("Delete itinerary booking error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to delete itinerary booking");
        }
      }),
    }),

  favorites: router({
    itinerary: router({
      add: publicProcedure
        .input(z.object({
          itineraryId: z.number(),
          title: z.string(),
          description: z.string().optional(),
          price: z.number().optional(),
          duration: z.string().optional(),
          imageUrl: z.string().optional(),
        }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const result = await addFavoriteItinerary(ctx.user.id, {
              userId: ctx.user.id,
              itineraryId: input.itineraryId,
              title: input.title,
              description: input.description,
              price: input.price ? String(input.price) : undefined,
              duration: input.duration,
              imageUrl: input.imageUrl,
            });
            return { success: true, data: result };
          } catch (error) {
            console.error("Add favorite itinerary error:", error);
            throw new Error("Failed to add favorite itinerary");
          }
        }),
      list: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          return await getFavoriteItineraries(ctx.user.id);
        } catch (error) {
          console.error("Get favorite itineraries error:", error);
          throw new Error("Failed to fetch favorite itineraries");
        }
      }),
      remove: publicProcedure
        .input(z.object({ itineraryId: z.number() }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            await removeFavoriteItinerary(ctx.user.id, input.itineraryId);
            return { success: true };
          } catch (error) {
            console.error("Remove favorite itinerary error:", error);
            throw new Error("Failed to remove favorite itinerary");
          }
        }),
      isFavorite: publicProcedure
        .input(z.object({ itineraryId: z.number() }))
        .query(async ({ ctx, input }) => {
          if (!ctx.user) return false;
          try {
            return await isFavoriteItinerary(ctx.user.id, input.itineraryId);
          } catch (error) {
            return false;
          }
        }),
    }),
    hotel: router({
      add: publicProcedure
        .input(z.object({
          hotelId: z.number(),
          name: z.string(),
          location: z.string().optional(),
          pricePerNight: z.number().optional(),
          rating: z.number().optional(),
          imageUrl: z.string().optional(),
        }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const result = await addFavoriteHotel(ctx.user.id, {
              userId: ctx.user.id,
              hotelId: input.hotelId,
              name: input.name,
              location: input.location,
              pricePerNight: input.pricePerNight ? String(input.pricePerNight) : undefined,
              rating: input.rating ? String(input.rating) : undefined,
              imageUrl: input.imageUrl,
            });
            return { success: true, data: result };
          } catch (error) {
            console.error("Add favorite hotel error:", error);
            throw new Error("Failed to add favorite hotel");
          }
        }),
      list: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          return await getFavoriteHotels(ctx.user.id);
        } catch (error) {
          console.error("Get favorite hotels error:", error);
          throw new Error("Failed to fetch favorite hotels");
        }
      }),
      remove: publicProcedure
        .input(z.object({ hotelId: z.number() }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            await removeFavoriteHotel(ctx.user.id, input.hotelId);
            return { success: true };
          } catch (error) {
            console.error("Remove favorite hotel error:", error);
            throw new Error("Failed to remove favorite hotel");
          }
        }),
      isFavorite: publicProcedure
        .input(z.object({ hotelId: z.number() }))
        .query(async ({ ctx, input }) => {
          if (!ctx.user) return false;
          try {
            return await isFavoriteHotel(ctx.user.id, input.hotelId);
          } catch (error) {
            return false;
          }
        }),
    }),
  }),

  // Booking Cart Routers
  bookingCart: router({
    // Itinerary Cart
    itinerary: router({
      add: publicProcedure
        .input(z.object({
          itineraryType: z.string().min(1),
          itineraryName: z.string().min(1),
          price: z.number().positive(),
          duration: z.string().min(1),
          description: z.string().optional(),
        }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const { addItineraryToCart } = await import("./db");
            const item = await addItineraryToCart({
              userId: ctx.user.id,
              itineraryType: input.itineraryType,
              itineraryName: input.itineraryName,
              price: input.price,
              duration: input.duration,
              description: input.description,
            });
            return { success: true, data: item };
          } catch (error) {
            console.error("Add itinerary to cart error:", error);
            throw new Error(error instanceof Error ? error.message : "Failed to add itinerary to cart");
          }
        }),
      list: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { getUserItineraryCart } = await import("./db");
          return await getUserItineraryCart(ctx.user.id);
        } catch (error) {
          console.error("Get itinerary cart error:", error);
          throw new Error("Failed to get itinerary cart");
        }
      }),
      remove: publicProcedure
        .input(z.object({ itemId: z.number() }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const { removeItineraryFromCart, getItineraryCartItemById } = await import("./db");
            const item = await getItineraryCartItemById(input.itemId);
            if (!item || item.userId !== ctx.user.id) {
              throw new Error("Item not found or unauthorized");
            }
            await removeItineraryFromCart(input.itemId);
            return { success: true };
          } catch (error) {
            console.error("Remove itinerary from cart error:", error);
            throw new Error(error instanceof Error ? error.message : "Failed to remove itinerary from cart");
          }
        }),
      clear: publicProcedure.mutation(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { clearUserItineraryCart } = await import("./db");
          await clearUserItineraryCart(ctx.user.id);
          return { success: true };
        } catch (error) {
          console.error("Clear itinerary cart error:", error);
          throw new Error("Failed to clear itinerary cart");
        }
      }),
    }),

    // Hotel Cart
    hotel: router({
      add: publicProcedure
        .input(z.object({
          hotelName: z.string().min(1),
          pricePerNight: z.number().positive(),
          nights: z.number().positive(),
          itineraryType: z.string().min(1),
          checkInDate: z.date().optional(),
          checkOutDate: z.date().optional(),
        }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const { addHotelToCart } = await import("./db");
            const item = await addHotelToCart({
              userId: ctx.user.id,
              hotelName: input.hotelName,
              pricePerNight: input.pricePerNight,
              nights: input.nights,
              totalPrice: input.pricePerNight * input.nights,
              itineraryType: input.itineraryType,
              checkInDate: input.checkInDate,
              checkOutDate: input.checkOutDate,
            });
            return { success: true, data: item };
          } catch (error) {
            console.error("Add hotel to cart error:", error);
            throw new Error(error instanceof Error ? error.message : "Failed to add hotel to cart");
          }
        }),
      list: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { getUserHotelCart } = await import("./db");
          return await getUserHotelCart(ctx.user.id);
        } catch (error) {
          console.error("Get hotel cart error:", error);
          throw new Error("Failed to get hotel cart");
        }
      }),
      remove: publicProcedure
        .input(z.object({ itemId: z.number() }))
        .mutation(async ({ ctx, input }) => {
          if (!ctx.user) throw new Error("Not authenticated");
          try {
            const { removeHotelFromCart, getHotelCartItemById } = await import("./db");
            const item = await getHotelCartItemById(input.itemId);
            if (!item || item.userId !== ctx.user.id) {
              throw new Error("Item not found or unauthorized");
            }
            await removeHotelFromCart(input.itemId);
            return { success: true };
          } catch (error) {
            console.error("Remove hotel from cart error:", error);
            throw new Error(error instanceof Error ? error.message : "Failed to remove hotel from cart");
          }
        }),
      clear: publicProcedure.mutation(async ({ ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { clearUserHotelCart } = await import("./db");
          await clearUserHotelCart(ctx.user.id);
          return { success: true };
        } catch (error) {
          console.error("Clear hotel cart error:", error);
          throw new Error("Failed to clear hotel cart");
        }
      }),
    }),

    // Full Cart
    getAll: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      try {
        const { getUserFullCart } = await import("./db");
        return await getUserFullCart(ctx.user.id);
      } catch (error) {
        console.error("Get full cart error:", error);
        throw new Error("Failed to get cart");
      }
    }),
    clearAll: publicProcedure.mutation(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      try {
        const { clearUserFullCart } = await import("./db");
        await clearUserFullCart(ctx.user.id);
        return { success: true };
      } catch (error) {
        console.error("Clear full cart error:", error);
        throw new Error("Failed to clear cart");
      }
    }),
  }),

  // PhonePe Payment Router
  phonePePayment: router({
    createPayment: publicProcedure
      .input(z.object({
        amount: z.number().positive(),
        itineraryCartIds: z.array(z.number()).optional(),
        hotelCartIds: z.array(z.number()).optional(),
        guestEmail: z.string().email().optional(),
        guestPhone: z.string().optional(),
        guestName: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          const { createPhonePePayment, getUserPhonePePayments } = await import("./db");
          // Allow both authenticated and non-authenticated users
          const userId = ctx.user?.id || 0; // Use 0 for guest users
          await createPhonePePayment({
            userId,
            amount: input.amount,
            paymentStatus: "pending",
          });
          // Get the latest payment
          const payments = await getUserPhonePePayments(userId);
          const latestPayment = payments[0];
          return { success: true, paymentId: latestPayment?.id, data: latestPayment };
        } catch (error) {
          console.error("Create PhonePe payment error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to create payment");
        }
      }),
    getPayment: publicProcedure
      .input(z.object({ paymentId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        try {
          const { getPhonePePaymentById } = await import("./db");
          const payment = await getPhonePePaymentById(input.paymentId);
          if (!payment || payment.userId !== ctx.user.id) {
            throw new Error("Payment not found");
          }
          return payment;
        } catch (error) {
          console.error("Get PhonePe payment error:", error);
          throw new Error("Failed to get payment");
        }
      }),
    verifyPayment: publicProcedure
      .input(z.object({
        paymentId: z.number(),
        verificationCode: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          const { updatePhonePePaymentStatus, getPhonePePaymentById } = await import("./db");
          const payment = await getPhonePePaymentById(input.paymentId);
          if (!payment) {
            throw new Error("Payment not found");
          }
          // Allow both authenticated users (check userId) and guest users (userId = 0)
          if (ctx.user && payment.userId !== ctx.user.id && payment.userId !== 0) {
            throw new Error("Unauthorized");
          }
          await updatePhonePePaymentStatus(input.paymentId, "completed", input.verificationCode);
          return { success: true };
        } catch (error) {
          console.error("Verify PhonePe payment error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to verify payment");
        }
      }),
    getUserPayments: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      try {
        const { getUserPhonePePayments } = await import("./db");
        return await getUserPhonePePayments(ctx.user.id);
      } catch (error) {
        console.error("Get user payments error:", error);
        throw new Error("Failed to get payments");
      }
    }),
  }),
});
export type AppRouter = typeof appRouter;
