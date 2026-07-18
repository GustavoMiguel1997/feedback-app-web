/**
 * Use Case: Toggle Upvote
 *
 * This use case handles upvoting/downvoting a feedback.
 *
 * Business Rules:
 * - User must be authenticated
 * - Feedback must exist
 * - User can upvote only once (toggle off removes it)
 * - Upvote count is automatically managed
 */

import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function toggleUpvote(
  repository: FeedbackRepository,
  feedbackId: string,
  userId: string,
): Promise<void> {
  // Business rules validation
  if (!feedbackId) {
    throw new Error('Feedback ID is required');
  }

  if (!userId) {
    throw new Error('User ID is required');
  }

  // Check if feedback exists
  const feedback = await repository.getById(feedbackId);
  if (!feedback) {
    throw new Error('Feedback não encontrado');
  }

  // Apply business rule: user cannot upvote their own feedback
  if (feedback.authorId === userId) {
    throw new Error('Você não pode votar no seu próprio feedback');
  }

  // Toggle upvote
  await repository.toggleUpvote(feedbackId, userId);
}
