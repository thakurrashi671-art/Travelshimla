import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createSignup, getAllSignups } from "./db";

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
});

export type AppRouter = typeof appRouter;
