import { z } from 'zod';
import { publicProcedure, router } from './_core/trpc';
import {
  createCommunityComment,
  deleteCommunityComment,
  getCommunityComments,
  likeCommunityComment,
  updateCommunityComment,
} from './db-comments';

const authorToken = z.string().min(32).max(128);
const commentText = z.string().trim().min(1, 'Write a comment before posting.').max(2_000);

export const commentsRouter = router({
  list: publicProcedure
    .input(z.object({ threadKey: z.string().trim().min(1).max(100), authorToken: authorToken.optional() }))
    .query(async ({ input }) => {
      const comments = await getCommunityComments(input.threadKey);
      // Never expose author tokens; only return an ownership flag for this browser session.
      return comments.map(({ authorToken: storedToken, ...comment }) => ({
        ...comment,
        isAuthor: Boolean(input.authorToken && input.authorToken === storedToken),
      }));
    }),

  create: publicProcedure
    .input(z.object({
      threadKey: z.string().trim().min(1).max(100),
      parentId: z.number().int().positive().optional(),
      authorName: z.string().trim().min(2, 'Enter your name.').max(80),
      authorToken,
      body: commentText,
    }))
    .mutation(async ({ input }) => createCommunityComment(input)),

  update: publicProcedure
    .input(z.object({ id: z.number().int().positive(), authorToken, body: commentText }))
    .mutation(async ({ input }) => updateCommunityComment(input.id, input.authorToken, input.body)),

  delete: publicProcedure
    .input(z.object({ id: z.number().int().positive(), authorToken }))
    .mutation(async ({ input }) => deleteCommunityComment(input.id, input.authorToken)),

  like: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => likeCommunityComment(input.id)),
});
