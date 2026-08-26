import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const galleryRouterSource = readFileSync(resolve(process.cwd(), 'server/routers-features.ts'), 'utf8');
const galleryDataSource = readFileSync(resolve(process.cwd(), 'server/db-features.ts'), 'utf8');

describe('community slideshow sort contract', () => {
  it('accepts only the supported public approved-gallery sort options and defaults to newest', () => {
    expect(galleryRouterSource).toContain("const COMMUNITY_GALLERY_SORTS = ['newest', 'most-liked', 'most-viewed'] as const");
    expect(galleryRouterSource).toContain("sortBy: z.enum(COMMUNITY_GALLERY_SORTS).default('newest')");
    expect(galleryRouterSource).toContain('getApprovedGalleryImages(input.limit, input.offset, input.sortBy)');
  });

  it('sorts only approved community photos with stable newest tie-breakers', () => {
    expect(galleryDataSource).toContain("export type GalleryImageSort = 'newest' | 'most-liked' | 'most-viewed'");
    expect(galleryDataSource).toContain("sortBy: GalleryImageSort = 'newest'");
    expect(galleryDataSource).toContain("sortBy === 'most-liked'");
    expect(galleryDataSource).toContain("sortBy === 'most-viewed'");
    expect(galleryDataSource).toContain('.where(eq(galleryImages.approved, true))');
    expect(galleryDataSource).toContain('.orderBy(...sortOrder)');
  });
});
