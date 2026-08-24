import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const galleryRouterSource = readFileSync(resolve(process.cwd(), 'server/routers-features.ts'), 'utf8');
const uploadComponentSource = readFileSync(resolve(process.cwd(), 'client/src/components/ImageUpload.tsx'), 'utf8');

describe('community gallery upload contract', () => {
  it('requires an authenticated image submission and stores validated files through S3', () => {
    expect(galleryRouterSource).toContain('submitPhoto: protectedProcedure');
    expect(galleryRouterSource).toContain("const COMMUNITY_IMAGE_MAX_BYTES = 5 * 1024 * 1024");
    expect(galleryRouterSource).toContain("['image/jpeg', 'image/png', 'image/webp']");
    expect(galleryRouterSource).toContain('isExpectedImageSignature');
    expect(galleryRouterSource).toContain('storagePut(imageKey, imageBuffer, mimeType)');
    expect(galleryRouterSource).toContain("status: 'pending' as const");
  });

  it('uses the secure submission procedure rather than persisting browser preview data as the gallery URL', () => {
    expect(uploadComponentSource).toContain('trpc.gallery.submitPhoto.useMutation');
    expect(uploadComponentSource).toContain('dataUrl: preview');
    expect(uploadComponentSource).not.toContain('imageUrl: preview');
    expect(uploadComponentSource).toContain('JPG, PNG, or WebP');
  });

  it('exposes an approved-photo-only view counter procedure for public slideshow visits', () => {
    expect(galleryRouterSource).toContain('recordView: publicProcedure');
    expect(galleryRouterSource).toContain('recordGalleryImageView(input.imageId)');
  });
});
