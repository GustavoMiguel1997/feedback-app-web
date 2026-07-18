/* eslint-disable @typescript-eslint/unbound-method -- asserting on vi.fn() mock methods */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  FeedbackCategory,
  FeedbackStatus,
  FeedbackWithMeta,
} from '@/domain/models/Feedback';

vi.mock('@/contexts/UserContext', () => ({
  useUser: () => ({
    uid: 'u1',
    email: 'u@e.com',
    displayName: 'U',
    photoURL: null,
  }),
}));

vi.mock('@/infrastructure/firebase', () => ({
  feedbackRepository: {
    getAllWithUserUpvote: vi.fn(),
    getById: vi.fn(),
    toggleUpvote: vi.fn().mockResolvedValue(undefined),
  },
  commentRepository: {
    getCommentCount: vi.fn().mockResolvedValue(0),
  },
}));

import { feedbackRepository } from '@/infrastructure/firebase';

import { FEEDBACKS_QUERY_KEY, useFeedbacks, useToggleUpvote } from './useFeedbacks';

function makeFeedback(over: Partial<FeedbackWithMeta> = {}): FeedbackWithMeta {
  return {
    id: 'f1',
    authorId: 'other',
    title: 'Title',
    category: FeedbackCategory.FEATURE,
    status: FeedbackStatus.SUGGESTION,
    detail: 'Detail',
    createdAt: new Date(),
    updatedAt: new Date(),
    upvoteCount: 5,
    commentCount: 0,
    userHasUpvoted: false,
    ...over,
  };
}

function createWrapper() {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return { client, Wrapper };
}

describe('useFeedbacks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches feedbacks and attaches comment counts', async () => {
    (feedbackRepository.getAllWithUserUpvote as ReturnType<typeof vi.fn>)
      .mockResolvedValue([makeFeedback({ id: 'f1' })]);
    (feedbackRepository.getById as ReturnType<typeof vi.fn>).mockResolvedValue(
      makeFeedback(),
    );

    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFeedbacks(), { wrapper: Wrapper });

    await waitFor(() => { expect(result.current.isSuccess).toBe(true); });
    expect(result.current.data?.[0].id).toBe('f1');
  });
});

describe('useToggleUpvote (optimistic)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (feedbackRepository.toggleUpvote as ReturnType<typeof vi.fn>).mockResolvedValue(
      undefined,
    );
  });

  it('optimistically increments the upvote in the cache', async () => {
    // Feedback owned by another user so the upvote use case succeeds
    (feedbackRepository.getById as ReturnType<typeof vi.fn>).mockResolvedValue(
      makeFeedback({ authorId: 'other' }),
    );

    const { client, Wrapper } = createWrapper();
    client.setQueryData(
      [FEEDBACKS_QUERY_KEY, 'u1'],
      [makeFeedback({ upvoteCount: 5, userHasUpvoted: false })],
    );

    const { result } = renderHook(() => useToggleUpvote(), {
      wrapper: Wrapper,
    });

    result.current.mutate('f1');

    await waitFor(() => {
      const data = client.getQueryData<FeedbackWithMeta[]>([
        FEEDBACKS_QUERY_KEY,
        'u1',
      ]);
      expect(data?.[0].userHasUpvoted).toBe(true);
      expect(data?.[0].upvoteCount).toBe(6);
    });
  });

  it('rolls back when voting on your own feedback fails', async () => {
    // Feedback owned by the current user -> use case rejects
    (feedbackRepository.getById as ReturnType<typeof vi.fn>).mockResolvedValue(
      makeFeedback({ authorId: 'u1' }),
    );

    const { client, Wrapper } = createWrapper();
    client.setQueryData(
      [FEEDBACKS_QUERY_KEY, 'u1'],
      [makeFeedback({ upvoteCount: 5, userHasUpvoted: false })],
    );

    const { result } = renderHook(() => useToggleUpvote(), {
      wrapper: Wrapper,
    });

    result.current.mutate('f1');

    await waitFor(() => { expect(result.current.isError).toBe(true); });

    const data = client.getQueryData<FeedbackWithMeta[]>([
      FEEDBACKS_QUERY_KEY,
      'u1',
    ]);
    expect(data?.[0].upvoteCount).toBe(5);
    expect(data?.[0].userHasUpvoted).toBe(false);
    expect(feedbackRepository.toggleUpvote).not.toHaveBeenCalled();
  });
});
