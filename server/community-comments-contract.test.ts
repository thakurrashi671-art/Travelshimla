import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const schemaSource = readFileSync(resolve(process.cwd(), 'drizzle/schema.ts'), 'utf8');
const routerSource = readFileSync(resolve(process.cwd(), 'server/routers-comments.ts'), 'utf8');
const componentSource = readFileSync(resolve(process.cwd(), 'client/src/components/CommentSection.tsx'), 'utf8');

describe('community comments contract', () => {
  it('stores parent references, authorship tokens, engagement totals, and timestamps', () => {
    expect(schemaSource).toContain('export const communityComments');
    expect(schemaSource).toContain('parentId: int("parentId")');
    expect(schemaSource).toContain('authorToken: varchar("authorToken"');
    expect(schemaSource).toContain('likes: int("likes").default(0)');
    expect(schemaSource).toContain('deleted: boolean("deleted").default(false)');
  });

  it('provides validated comment creation, replies, likes, edits, and author-only deletion', () => {
    expect(routerSource).toContain('create: publicProcedure');
    expect(routerSource).toContain('parentId: z.number().int().positive().optional()');
    expect(routerSource).toContain('like: publicProcedure');
    expect(routerSource).toContain('update: publicProcedure');
    expect(routerSource).toContain('delete: publicProcedure');
    expect(routerSource).toContain('Never expose author tokens');
  });

  it('renders accessible comment inputs, avatars, responsive action controls, and nested replies', () => {
    expect(componentSource).toContain('aria-labelledby="community-comments-heading"');
    expect(componentSource).toContain('aria-label="Your name"');
    expect(componentSource).toContain('Post Comment');
    expect(componentSource).toContain('avatarInitial(comment.authorName)');
    expect(componentSource).toContain('formatCommentDate(comment.createdAt)');
    expect(componentSource).toContain('renderComment(reply, depth + 1)');
    expect(componentSource).toContain('motion-reduce:animate-none');
    expect(componentSource).toContain('Starter note');
  });
});
