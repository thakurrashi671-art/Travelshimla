import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { useList, useCreate, useUpdate, useDelete, useLike, createMutate, likeMutate, invalidate } = vi.hoisted(() => ({
  useList: vi.fn(),
  useCreate: vi.fn(),
  useUpdate: vi.fn(),
  useDelete: vi.fn(),
  useLike: vi.fn(),
  createMutate: vi.fn(),
  likeMutate: vi.fn(),
  invalidate: vi.fn(),
}));

vi.mock('@/lib/trpc', () => ({
  trpc: {
    useUtils: () => ({ comments: { list: { invalidate } } }),
    comments: {
      list: { useQuery: useList },
      create: { useMutation: useCreate },
      update: { useMutation: useUpdate },
      delete: { useMutation: useDelete },
      like: { useMutation: useLike },
    },
  },
}));

import { CommentSection } from './CommentSection';

const identity = { token: '4f24d719-d6f7-4496-9c3b-73efb9b59b5b', name: '' };

beforeEach(() => {
  window.localStorage.setItem('travel-shimla-comment-author-token', JSON.stringify(identity));
  useList.mockReturnValue({ data: [], isLoading: false, isError: false });
  useCreate.mockReturnValue({ mutate: createMutate, isPending: false });
  useUpdate.mockReturnValue({ mutate: vi.fn(), isPending: false });
  useDelete.mockReturnValue({ mutate: vi.fn(), isPending: false });
  useLike.mockReturnValue({ mutate: likeMutate, isPending: false });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  window.localStorage.clear();
});

describe('CommentSection', () => {
  it('keeps the post action unavailable until a name and comment are provided', () => {
    render(<CommentSection />);
    expect(screen.getByRole('button', { name: 'Post Comment' }).hasAttribute('disabled')).toBe(true);
    expect(screen.getByText(/start the conversation/i)).toBeTruthy();
  });

  it('posts a name and comment without reloading the page', () => {
    render(<CommentSection />);
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Aarav' } });
    fireEvent.change(screen.getByLabelText('Write a comment'), { target: { value: 'What is the best time to visit?' } });
    fireEvent.click(screen.getByRole('button', { name: 'Post Comment' }));

    expect(createMutate).toHaveBeenCalledWith({
      threadKey: 'community-gallery',
      parentId: undefined,
      authorName: 'Aarav',
      authorToken: identity.token,
      body: 'What is the best time to visit?',
    });
  });

  it('renders nested replies, timestamps, avatars, engagement actions, and author controls', () => {
    useList.mockReturnValue({
      data: [
        { id: 1, parentId: null, authorName: 'Travel Shimla Team', body: 'Welcome to the community discussion.', likes: 2, deleted: false, isAuthor: true, createdAt: new Date('2026-08-24T09:30:00Z') },
        { id: 2, parentId: 1, authorName: 'Maya', body: 'Start early to enjoy a quieter walk.', likes: 1, deleted: false, isAuthor: false, createdAt: new Date('2026-08-24T10:00:00Z') },
      ],
      isLoading: false,
      isError: false,
    });
    render(<CommentSection />);

    expect(screen.getByLabelText('Comment from Travel Shimla Team')).toBeTruthy();
    expect(screen.getByLabelText('Comment from Maya')).toBeTruthy();
    expect(screen.getByText('Starter note')).toBeTruthy();
    expect(screen.getByRole('button', { name: /edit/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /delete/i })).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button', { name: /reply/i })[0]);
    expect(screen.getByRole('button', { name: 'Post Reply' })).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button', { name: /2/i })[0]);
    expect(likeMutate).toHaveBeenCalledWith({ id: 1 }, expect.any(Object));
  });
});
