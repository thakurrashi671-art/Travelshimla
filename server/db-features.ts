import { getDb } from './db';
import { galleryImages, contactInquiries, newsletterSubscribers } from '../drizzle/schema';
import { and, desc, eq, sql } from 'drizzle-orm';

let db: any = null;

async function ensureDb() {
  if (!db) {
    db = await getDb();
  }
  return db;
}

// Gallery image functions
export type GalleryImageSort = 'newest' | 'most-liked' | 'most-viewed';

export async function addGalleryImage(
  userId: number | null,
  title: string,
  description: string | undefined,
  imageUrl: string,
  imageKey: string,
  location?: string,
  season?: string
) {
  const database = await ensureDb();
  const result = await database.insert(galleryImages).values({
    userId,
    title,
    description,
    imageUrl,
    imageKey,
    location,
    season,
    approved: false,
  });
  return result;
}

export async function getApprovedGalleryImages(
  limit = 20,
  offset = 0,
  sortBy: GalleryImageSort = 'newest'
) {
  const database = await ensureDb();
  const sortOrder = sortBy === 'most-liked'
    ? [desc(galleryImages.likes), desc(galleryImages.createdAt), desc(galleryImages.id)]
    : sortBy === 'most-viewed'
      ? [desc(galleryImages.views), desc(galleryImages.createdAt), desc(galleryImages.id)]
      : [desc(galleryImages.createdAt), desc(galleryImages.id)];
  const images = await database
    .select()
    .from(galleryImages)
    .where(eq(galleryImages.approved, true))
    .orderBy(...sortOrder)
    .limit(limit)
    .offset(offset);
  return images;
}

export async function getUserGalleryImages(userId: number) {
  const database = await ensureDb();
  const images = await database
    .select()
    .from(galleryImages)
    .where(eq(galleryImages.userId, userId))
    .orderBy(desc(galleryImages.createdAt));
  return images;
}

export async function approveGalleryImage(imageId: number) {
  const database = await ensureDb();
  const result = await database
    .update(galleryImages)
    .set({ approved: true })
    .where(eq(galleryImages.id, imageId));
  return result;
}

export async function likeGalleryImage(imageId: number) {
  const database = await ensureDb();
  await database
    .update(galleryImages)
    .set({ likes: sql`${galleryImages.likes} + 1` })
    .where(and(eq(galleryImages.id, imageId), eq(galleryImages.approved, true)));

  const image = await database
    .select({ id: galleryImages.id, likes: galleryImages.likes, views: galleryImages.views })
    .from(galleryImages)
    .where(and(eq(galleryImages.id, imageId), eq(galleryImages.approved, true)))
    .limit(1);
  return image[0] ?? null;
}

export async function recordGalleryImageView(imageId: number) {
  const database = await ensureDb();
  await database
    .update(galleryImages)
    .set({ views: sql`${galleryImages.views} + 1` })
    .where(and(eq(galleryImages.id, imageId), eq(galleryImages.approved, true)));

  const image = await database
    .select({ id: galleryImages.id, likes: galleryImages.likes, views: galleryImages.views })
    .from(galleryImages)
    .where(and(eq(galleryImages.id, imageId), eq(galleryImages.approved, true)))
    .limit(1);
  return image[0] ?? null;
}

// Contact inquiry functions
export async function submitContactInquiry(
  name: string,
  email: string,
  phone: string,
  message: string,
  itineraryPreference?: string,
  budget?: string,
  travelDates?: string,
  numberOfPeople?: number,
  userId?: number
) {
  const database = await ensureDb();
  const result = await database.insert(contactInquiries).values({
    userId,
    name,
    email,
    phone,
    message,
    itineraryPreference,
    budget,
    travelDates,
    numberOfPeople,
    status: 'new',
  });
  return result;
}

export async function getContactInquiries(limit = 50, offset = 0) {
  const database = await ensureDb();
  const inquiries = await database
    .select()
    .from(contactInquiries)
    .orderBy(desc(contactInquiries.createdAt))
    .limit(limit)
    .offset(offset);
  return inquiries;
}

export async function updateInquiryStatus(
  inquiryId: number,
  status: 'new' | 'read' | 'responded' | 'closed'
) {
  const database = await ensureDb();
  const result = await database
    .update(contactInquiries)
    .set({
      status,
      respondedAt: status === 'responded' ? new Date() : undefined,
    })
    .where(eq(contactInquiries.id, inquiryId));
  return result;
}

// Newsletter subscriber functions
export async function subscribeToNewsletter(email: string, name?: string) {
  const database = await ensureDb();
  const existing = await database
    .select()
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, email))
    .limit(1);

  if (existing.length > 0) {
    // Update existing subscription
    const result = await database
      .update(newsletterSubscribers)
      .set({
        subscribed: true,
        unsubscribedAt: null,
        name: name || existing[0].name,
      })
      .where(eq(newsletterSubscribers.email, email));
    return result;
  }

  // Create new subscription
  const result = await database.insert(newsletterSubscribers).values({
    email,
    name,
    subscribed: true,
  });
  return result;
}

export async function unsubscribeFromNewsletter(email: string) {
  const database = await ensureDb();
  const result = await database
    .update(newsletterSubscribers)
    .set({
      subscribed: false,
      unsubscribedAt: new Date(),
    })
    .where(eq(newsletterSubscribers.email, email));
  return result;
}

export async function getActiveSubscribers() {
  const database = await ensureDb();
  const subscribers = await database
    .select()
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.subscribed, true));
  return subscribers;
}

export async function confirmNewsletterSubscription(email: string) {
  const database = await ensureDb();
  const result = await database
    .update(newsletterSubscribers)
    .set({
      confirmedAt: new Date(),
    })
    .where(eq(newsletterSubscribers.email, email));
  return result;
}
