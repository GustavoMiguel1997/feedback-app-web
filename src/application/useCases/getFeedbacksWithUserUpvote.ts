/**
 * Use Case: Get Feedbacks With User Upvote Status
 *
 * This use case fetches feedbacks and includes information about
 * whether the current user has upvoted each feedback.
 *
 * Business Rules:
 * - Requires authenticated user
 * - Returns feedbacks with upvote status
 */

import { FeedbackWithUpvote } from '@/domain/models/Feedback';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function getFeedbacksWithUserUpvote(
  repository: FeedbackRepository,
  userId: string,
): Promise<FeedbackWithUpvote[]> {
  if (!userId) {
    throw new Error(
      'User ID is required to fetch feedbacks with upvote status',
    );
  }

  const feedbacks = await repository.getAllWithUserUpvote(userId);

  // Business rules can be applied here
  // For example: filter by user permissions, apply privacy rules, etc.

  return feedbacks;
}
