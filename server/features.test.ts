import { describe, it, expect, beforeAll } from 'vitest';
import {
  addGalleryImage,
  getApprovedGalleryImages,
  submitContactInquiry,
  subscribeToNewsletter,
  unsubscribeFromNewsletter,
} from './db-features';

describe('Gallery Features', () => {
  it('should add a gallery image', async () => {
    const result = await addGalleryImage(
      1,
      'Beautiful Shimla View',
      'A stunning view of Shimla',
      'https://example.com/image.jpg',
      'gallery/image-123.jpg',
      'Shimla',
      'Summer'
    );
    expect(result).toBeDefined();
  });

  it('should get approved gallery images', async () => {
    const images = await getApprovedGalleryImages(10, 0);
    expect(Array.isArray(images)).toBe(true);
  });
});

describe('Contact Inquiry Features', () => {
  it('should submit a contact inquiry', async () => {
    const result = await submitContactInquiry(
      'John Doe',
      'john@example.com',
      '9876543210',
      'I would like to book a custom itinerary for my family',
      '5-day-adventure',
      '₹50,000 - ₹100,000',
      '2026-08-15 to 2026-08-20',
      4
    );
    expect(result).toBeDefined();
  });
});

describe('Newsletter Features', () => {
  it('should subscribe to newsletter', async () => {
    const result = await subscribeToNewsletter('subscriber@example.com', 'John Subscriber');
    expect(result).toBeDefined();
  });

  it('should unsubscribe from newsletter', async () => {
    // First subscribe
    await subscribeToNewsletter('unsubscriber@example.com', 'Jane Unsubscriber');
    
    // Then unsubscribe
    const result = await unsubscribeFromNewsletter('unsubscriber@example.com');
    expect(result).toBeDefined();
  });
});
