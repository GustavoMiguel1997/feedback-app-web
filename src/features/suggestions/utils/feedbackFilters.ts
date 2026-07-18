/**
 * Pure helpers for the Suggestions screen.
 *
 * Kept framework-free so the filtering/sorting business rules of the challenge
 * (status filter, category filter, sort by upvotes/comments) can be unit tested
 * without rendering React.
 */

import { FeedbackStatus } from '@/domain/models/Feedback';
import type { FeedbackWithMeta } from '@/domain/models/Feedback';

export const SORT = {
  MOST_UPVOTES: '1',
  LEAST_UPVOTES: '2',
  MOST_COMMENTS: '3',
  LEAST_COMMENTS: '4',
} as const;

export const ALL_CATEGORIES = 'all';

/**
 * Returns a new array sorted according to the selected sort option.
 * Never mutates the input.
 */
export function sortFeedbacks(
  list: FeedbackWithMeta[],
  sort: string,
): FeedbackWithMeta[] {
  const arr = [...list];
  switch (sort) {
    case SORT.LEAST_UPVOTES:
      return arr.sort((a, b) => a.upvoteCount - b.upvoteCount);
    case SORT.MOST_COMMENTS:
      return arr.sort((a, b) => b.commentCount - a.commentCount);
    case SORT.LEAST_COMMENTS:
      return arr.sort((a, b) => a.commentCount - b.commentCount);
    case SORT.MOST_UPVOTES:
    default:
      return arr.sort((a, b) => b.upvoteCount - a.upvoteCount);
  }
}

/**
 * Applies the Suggestions page rules: only `suggestion` status, optional
 * category filter, then sorting.
 */
export function getSuggestions(
  feedbacks: FeedbackWithMeta[],
  category: string,
  sort: string,
): FeedbackWithMeta[] {
  let list = feedbacks.filter((f) => f.status === FeedbackStatus.SUGGESTION);

  if (category !== ALL_CATEGORIES) {
    list = list.filter((f) => (f.category as string) === category);
  }

  return sortFeedbacks(list, sort);
}

/**
 * Counts feedbacks per roadmap status for the sidebar widget.
 */
export function countByStatus(feedbacks: FeedbackWithMeta[]) {
  return {
    planned: feedbacks.filter((f) => f.status === FeedbackStatus.PLANNED)
      .length,
    inProgress: feedbacks.filter((f) => f.status === FeedbackStatus.IN_PROGRESS)
      .length,
    live: feedbacks.filter((f) => f.status === FeedbackStatus.LIVE).length,
  };
}
