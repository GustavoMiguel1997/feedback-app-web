/**
 * Use Case: Get Feedbacks With Meta (upvote status + comment count)
 *
 * Combines feedback data with the current user's upvote status and the
 * total comment count for each feedback. This powers the Suggestions and
 * Roadmap screens, which need both upvotes and comment counts to sort/display.
 *
 * Business Rules:
 * - Requires an authenticated user
 * - Comment count includes replies (matches the challenge definition)
 */

import { FeedbackWithMeta } from '@/domain/models/Feedback';
import { CommentRepository } from '@/domain/repositories/CommentRepository';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function getFeedbacksWithMeta(
  feedbackRepository: FeedbackRepository,
  commentRepository: CommentRepository,
  userId: string,
): Promise<FeedbackWithMeta[]> {
  if (!userId) {
    throw new Error('User ID is required to fetch feedbacks with meta');
  }

  const feedbacks = await feedbackRepository.getAllWithUserUpvote(userId);

  // Fetch comment counts in parallel to avoid sequential round-trips
  const counts = await Promise.all(
    feedbacks.map((feedback) =>
      feedback.id
        ? commentRepository.getCommentCount(feedback.id)
        : Promise.resolve(0),
    ),
  );

  return feedbacks.map((feedback, index) => ({
    ...feedback,
    commentCount: counts[index],
  }));
}
