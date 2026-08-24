import { and, asc, eq, sql } from 'drizzle-orm';
import { communityComments } from '../drizzle/schema';
import { getDb } from './db';

export async function getCommunityComments(threadKey: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  return db
    .select()
    .from(communityComments)
    .where(eq(communityComments.threadKey, threadKey))
    .orderBy(asc(communityComments.createdAt));
}

export async function createCommunityComment(input: {
  threadKey: string;
  parentId?: number;
  authorName: string;
  authorToken: string;
  body: string;
}) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  if (input.parentId) {
    const parent = await db
      .select({ id: communityComments.id })
      .from(communityComments)
      .where(and(eq(communityComments.id, input.parentId), eq(communityComments.threadKey, input.threadKey)))
      .limit(1);
    if (!parent[0]) throw new Error('The comment you are replying to is no longer available');
  }

  return db.insert(communityComments).values({
    threadKey: input.threadKey,
    parentId: input.parentId,
    authorName: input.authorName,
    authorToken: input.authorToken,
    body: input.body,
  });
}

async function getOwnedComment(id: number, authorToken: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const comment = await db
    .select()
    .from(communityComments)
    .where(eq(communityComments.id, id))
    .limit(1);
  if (!comment[0] || comment[0].authorToken !== authorToken) {
    throw new Error('You can only manage your own comments');
  }
  return { db, comment: comment[0] };
}

export async function updateCommunityComment(id: number, authorToken: string, body: string) {
  const { db, comment } = await getOwnedComment(id, authorToken);
  if (comment.deleted) throw new Error('Deleted comments cannot be edited');
  return db.update(communityComments).set({ body }).where(eq(communityComments.id, id));
}

export async function deleteCommunityComment(id: number, authorToken: string) {
  const { db } = await getOwnedComment(id, authorToken);
  // Soft deletion preserves reply context while removing the original message from public view.
  return db.update(communityComments).set({ deleted: true, body: '' }).where(eq(communityComments.id, id));
}

export async function likeCommunityComment(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db
    .update(communityComments)
    .set({ likes: sql`${communityComments.likes} + 1` })
    .where(and(eq(communityComments.id, id), eq(communityComments.deleted, false)));
  const updated = await db
    .select({ id: communityComments.id, likes: communityComments.likes })
    .from(communityComments)
    .where(eq(communityComments.id, id))
    .limit(1);
  return updated[0] ?? null;
}
