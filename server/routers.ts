import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { sdk } from "./_core/sdk";
import { createSignup, getAllSignups, createEmailLogin, getEmailLoginByEmail, verifyPassword, createNotification, getNotifications, markNotificationAsRead, deleteNotification, createAuthCredential, getAuthCredentialByEmail, getAuthCredentialByPhone, createEmailUser, getUserByOpenId } from "./db";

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
    create: publicProcedure
      .input(z.object({
        userId: z.number().optional(),
        title: z.string().min(1, "Title is required"),
        message: z.string().min(1, "Message is required"),
        type: z.enum(["info", "success", "warning", "error", "promotional", "booking", "alert"]).default("info"),
        actionUrl: z.string().optional(),
        actionText: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await createNotification(input);
          return {
            success: true,
            message: "Notification created successfully",
            data: result,
          };
        } catch (error) {
          console.error("Notification creation error:", error);
          throw new Error("Failed to create notification");
        }
      }),
    list: publicProcedure
      .input(z.object({
        userId: z.number().optional(),
      }))
      .query(async ({ input }) => {
        try {
          const notifs = await getNotifications(input.userId);
          return notifs;
        } catch (error) {
          console.error("Notification list error:", error);
          return [];
        }
      }),
    markAsRead: publicProcedure
      .input(z.object({
        notificationId: z.number(),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await markNotificationAsRead(input.notificationId);
          return {
            success: true,
            message: "Notification marked as read",
            data: result,
          };
        } catch (error) {
          console.error("Mark as read error:", error);
          throw new Error("Failed to mark notification as read");
        }
      }),
    delete: publicProcedure
      .input(z.object({
        notificationId: z.number(),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await deleteNotification(input.notificationId);
          return {
            success: true,
            message: "Notification deleted successfully",
            data: result,
          };
        } catch (error) {
          console.error("Delete notification error:", error);
          throw new Error("Failed to delete notification");
        }
      }),
  }),

  emailAuth: router({
    login: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const authCred = await getAuthCredentialByEmail(input.email);
          if (!authCred) {
            throw new Error("Invalid email or password");
          }

          const passwordMatch = verifyPassword(input.password, authCred.passwordHash);
          if (!passwordMatch) {
            throw new Error("Invalid email or password");
          }

          // Get user record to get openId
          const user = await getUserByOpenId(`email_${authCred.email.replace(/[^a-zA-Z0-9]/g, '_')}`);
          if (!user) {
            throw new Error("User not found");
          }

          // Create session token and set cookie
          const sessionToken = await sdk.createSessionToken(user.openId);
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

          return {
            success: true,
            message: "Login successful!",
            userId: authCred.userId,
          };
        } catch (error) {
          console.error("Email login error:", error);
          throw new Error(error instanceof Error ? error.message : "Login failed");
        }
      }),
    signup: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        phone: z.string().min(10, "Phone number must be at least 10 digits"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          // Check if email already exists
          const existingEmail = await getAuthCredentialByEmail(input.email);
          if (existingEmail) {
            throw new Error("Email already registered");
          }

          // Check if phone already exists
          const existingPhone = await getAuthCredentialByPhone(input.phone);
          if (existingPhone) {
            throw new Error("Phone number already registered");
          }

          // Create user record
          const user = await createEmailUser({
            email: input.email,
            phone: input.phone,
            name: input.email.split('@')[0],
          });

          if (!user) {
            throw new Error("Failed to create user");
          }

          // Create auth credential with email, phone, and password
          const authCred = await createAuthCredential({
            userId: user.id,
            email: input.email,
            phone: input.phone,
            passwordHash: input.password,
          });

          // Create session token and set cookie
          const sessionToken = await sdk.createSessionToken(user.openId);
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

          return {
            success: true,
            message: "Account created successfully! You are now logged in.",
            data: { userId: user.id, email: user.email },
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
});

export type AppRouter = typeof appRouter;
