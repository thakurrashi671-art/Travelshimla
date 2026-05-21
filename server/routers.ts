import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createSignup, getAllSignups, createEmailLogin, getEmailLoginByEmail, verifyPassword } from "./db";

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

  emailAuth: router({
    login: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const emailLogin = await getEmailLoginByEmail(input.email);
          if (!emailLogin) {
            throw new Error("Invalid email or password");
          }

          const passwordMatch = verifyPassword(input.password, emailLogin.passwordHash);
          if (!passwordMatch) {
            throw new Error("Invalid email or password");
          }

          return {
            success: true,
            message: "Login successful!",
            userId: emailLogin.userId,
          };
        } catch (error) {
          console.error("Email login error:", error);
          throw new Error(error instanceof Error ? error.message : "Login failed");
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
