import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { useQuery, useLikeMutation, useViewMutation, likeMutate, viewMutate, invalidateApproved } = vi.hoisted(() => ({
  useQuery: vi.fn(),
  useLikeMutation: vi.fn(),
  useViewMutation: vi.fn(),
  likeMutate: vi.fn(),
  viewMutate: vi.fn(),
  invalidateApproved: vi.fn(),
}));

vi.mock('@/lib/trpc', () => ({
  trpc: {
    useUtils: () => ({ gallery: { getApproved: { invalidate: invalidateApproved } } }),
    gallery: {
      getApproved: { useQuery },
      like: { useMutation: useLikeMutation },
      recordView: { useMutation: useViewMutation },
    },
  },
}));

import { CommunitySlideshow } from './CommunitySlideshow';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('CommunitySlideshow', () => {
  beforeEach(() => {
    likeMutate.mockReset();
    viewMutate.mockReset();
    useLikeMutation.mockReturnValue({ mutate: likeMutate, isPending: false });
    useViewMutation.mockReturnValue({ mutate: viewMutate, isPending: false });
  });

  it('shows a clear empty state while it waits for approved community photos', () => {
    useQuery.mockReturnValue({ data: [], isLoading: false });
    render(<CommunitySlideshow />);

    expect(screen.getByText(/ready for its first approved photo/i)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /show next community photo/i })).toBeNull();
  });

  it('shows a recoverable message when the public community feed is unavailable', () => {
    useQuery.mockReturnValue({ data: [], isLoading: false, isError: true });
    render(<CommunitySlideshow />);

    expect(screen.getByText(/temporarily unavailable/i)).toBeTruthy();
  });

  it('lets visitors pause and move through approved community photos', () => {
    useQuery.mockReturnValue({
      isLoading: false,
      data: [
        { id: 1, imageUrl: '/manus-storage/one.jpg', title: 'Morning ridge', location: 'The Ridge' },
        { id: 2, imageUrl: '/manus-storage/two.jpg', title: 'Winter Kufri', location: 'Kufri' },
      ],
    });
    render(<CommunitySlideshow />);

    expect(screen.getByRole('heading', { name: 'Morning ridge' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /show next community photo/i }));
    expect(screen.getByRole('heading', { name: 'Winter Kufri' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.getByRole('button', { name: 'Resume' })).toBeTruthy();
  });

  it('lets visitors order approved community photos by newest, likes, or views', async () => {
    useQuery.mockReturnValue({
      isLoading: false,
      data: [
        { id: 1, imageUrl: '/manus-storage/one.jpg', title: 'Morning ridge', likes: 3, views: 12 },
        { id: 2, imageUrl: '/manus-storage/two.jpg', title: 'Winter Kufri', likes: 8, views: 5 },
      ],
    });
    render(<CommunitySlideshow />);

    expect(useQuery).toHaveBeenLastCalledWith({ limit: 8, offset: 0, sortBy: 'newest' });
    const sortTrigger = screen.getByRole('button', { name: 'Sort community photos: Newest' });
    fireEvent.keyDown(sortTrigger, { key: 'ArrowDown' });
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Most liked' }));

    await waitFor(() => expect(useQuery).toHaveBeenLastCalledWith({ limit: 8, offset: 0, sortBy: 'most-liked' }));
    expect(screen.getByRole('button', { name: 'Sort community photos: Most liked' })).toBeTruthy();
  });

  it('records one view per displayed photo and shows its current count', async () => {
    viewMutate.mockImplementation(({ imageId }, options) => options?.onSuccess?.({ id: imageId, likes: 3, views: imageId === 1 ? 18 : 7 }));
    useQuery.mockReturnValue({
      isLoading: false,
      data: [
        { id: 1, imageUrl: '/manus-storage/one.jpg', title: 'Morning ridge', likes: 3, views: 17 },
        { id: 2, imageUrl: '/manus-storage/two.jpg', title: 'Winter Kufri', likes: 4, views: 6 },
      ],
    });
    render(<CommunitySlideshow />);

    await waitFor(() => expect(viewMutate).toHaveBeenCalledTimes(1));
    expect(screen.getByText('18 views')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /show next community photo/i }));
    await waitFor(() => expect(viewMutate).toHaveBeenCalledTimes(2));
    fireEvent.click(screen.getByRole('button', { name: /show previous community photo/i }));
    await waitFor(() => expect(viewMutate).toHaveBeenCalledTimes(2));
  });

  it('lets a visitor like the active photo once during the slideshow session', () => {
    useQuery.mockReturnValue({
      isLoading: false,
      data: [{ id: 1, imageUrl: '/manus-storage/one.jpg', title: 'Morning ridge', likes: 8, views: 21 }],
    });
    render(<CommunitySlideshow />);

    const likeButton = screen.getByRole('button', { name: 'Like Morning ridge' });
    expect(likeButton.textContent).toContain('8');
    fireEvent.click(likeButton);
    expect(likeMutate).toHaveBeenCalledTimes(1);
    expect(likeMutate).toHaveBeenCalledWith({ imageId: 1 }, expect.any(Object));
    expect(screen.getByRole('button', { name: 'Liked Morning ridge' }).textContent).toContain('9');
    expect(screen.getByRole('button', { name: 'Liked Morning ridge' }).hasAttribute('disabled')).toBe(true);
  });
});
