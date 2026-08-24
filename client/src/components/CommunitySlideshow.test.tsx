import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const { useQuery } = vi.hoisted(() => ({ useQuery: vi.fn() }));

vi.mock('@/lib/trpc', () => ({
  trpc: {
    gallery: {
      getApproved: { useQuery },
    },
  },
}));

import { CommunitySlideshow } from './CommunitySlideshow';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('CommunitySlideshow', () => {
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
});
