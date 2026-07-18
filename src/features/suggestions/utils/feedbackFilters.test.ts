import { describe, expect, it } from 'vitest';

import {
  FeedbackCategory,
  FeedbackStatus,
  FeedbackWithMeta,
} from '@/domain/models/Feedback';

import {
  ALL_CATEGORIES,
  SORT,
  countByStatus,
  getSuggestions,
  sortFeedbacks,
} from './feedbackFilters';

function makeFeedback(
  overrides: Partial<FeedbackWithMeta> = {},
): FeedbackWithMeta {
  return {
    id: Math.random().toString(36).slice(2),
    authorId: 'author',
    title: 'Title',
    category: FeedbackCategory.FEATURE,
    status: FeedbackStatus.SUGGESTION,
    detail: 'Detail',
    createdAt: new Date(),
    updatedAt: new Date(),
    upvoteCount: 0,
    commentCount: 0,
    userHasUpvoted: false,
    ...overrides,
  };
}

describe('sortFeedbacks', () => {
  const list = [
    makeFeedback({ upvoteCount: 5, commentCount: 1 }),
    makeFeedback({ upvoteCount: 1, commentCount: 8 }),
    makeFeedback({ upvoteCount: 9, commentCount: 3 }),
  ];

  it('sorts by most upvotes (default)', () => {
    const result = sortFeedbacks(list, SORT.MOST_UPVOTES);
    expect(result.map((f) => f.upvoteCount)).toEqual([9, 5, 1]);
  });

  it('sorts by least upvotes', () => {
    const result = sortFeedbacks(list, SORT.LEAST_UPVOTES);
    expect(result.map((f) => f.upvoteCount)).toEqual([1, 5, 9]);
  });

  it('sorts by most comments', () => {
    const result = sortFeedbacks(list, SORT.MOST_COMMENTS);
    expect(result.map((f) => f.commentCount)).toEqual([8, 3, 1]);
  });

  it('sorts by least comments', () => {
    const result = sortFeedbacks(list, SORT.LEAST_COMMENTS);
    expect(result.map((f) => f.commentCount)).toEqual([1, 3, 8]);
  });

  it('falls back to most upvotes for an unknown sort key', () => {
    const result = sortFeedbacks(list, 'unknown');
    expect(result.map((f) => f.upvoteCount)).toEqual([9, 5, 1]);
  });

  it('does not mutate the input array', () => {
    const original = [...list];
    sortFeedbacks(list, SORT.LEAST_UPVOTES);
    expect(list).toEqual(original);
  });
});

describe('getSuggestions', () => {
  const feedbacks = [
    makeFeedback({ status: FeedbackStatus.SUGGESTION, upvoteCount: 2 }),
    makeFeedback({ status: FeedbackStatus.PLANNED, upvoteCount: 10 }),
    makeFeedback({ status: FeedbackStatus.IN_PROGRESS, upvoteCount: 10 }),
    makeFeedback({ status: FeedbackStatus.LIVE, upvoteCount: 10 }),
    makeFeedback({
      status: FeedbackStatus.SUGGESTION,
      category: FeedbackCategory.BUG,
      upvoteCount: 7,
    }),
  ];

  it('returns only feedbacks with suggestion status', () => {
    const result = getSuggestions(feedbacks, ALL_CATEGORIES, SORT.MOST_UPVOTES);
    expect(result).toHaveLength(2);
    expect(result.every((f) => f.status === FeedbackStatus.SUGGESTION)).toBe(
      true,
    );
  });

  it('filters by category when not "all"', () => {
    const result = getSuggestions(
      feedbacks,
      FeedbackCategory.BUG,
      SORT.MOST_UPVOTES,
    );
    expect(result).toHaveLength(1);
    expect(result[0].category).toBe(FeedbackCategory.BUG);
  });

  it('applies sorting to the filtered result', () => {
    const result = getSuggestions(feedbacks, ALL_CATEGORIES, SORT.MOST_UPVOTES);
    expect(result.map((f) => f.upvoteCount)).toEqual([7, 2]);
  });

  it('returns an empty array when no suggestions match', () => {
    const result = getSuggestions(
      feedbacks,
      FeedbackCategory.UX,
      SORT.MOST_UPVOTES,
    );
    expect(result).toEqual([]);
  });
});

describe('countByStatus', () => {
  it('counts feedbacks per roadmap status', () => {
    const feedbacks = [
      makeFeedback({ status: FeedbackStatus.PLANNED }),
      makeFeedback({ status: FeedbackStatus.PLANNED }),
      makeFeedback({ status: FeedbackStatus.IN_PROGRESS }),
      makeFeedback({ status: FeedbackStatus.LIVE }),
      makeFeedback({ status: FeedbackStatus.SUGGESTION }),
    ];

    expect(countByStatus(feedbacks)).toEqual({
      planned: 2,
      inProgress: 1,
      live: 1,
    });
  });

  it('returns zeros for an empty list', () => {
    expect(countByStatus([])).toEqual({ planned: 0, inProgress: 0, live: 0 });
  });
});
