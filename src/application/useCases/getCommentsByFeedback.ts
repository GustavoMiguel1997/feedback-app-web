/**
 * Use Case: Get Comments by Feedback ID
 *
 * Retrieves all comments and replies for a specific feedback.
 */

import { CommentWithReplies } from '@/domain/models/Comment';
import { CommentRepository } from '@/domain/repositories/CommentRepository';

export async function getCommentsByFeedback(
  repository: CommentRepository,
  feedbackId: string,
): Promise<CommentWithReplies[]> {
  if (!feedbackId) {
    throw new Error('Feedback ID is required');
  }

  return repository.getByFeedbackId(feedbackId);
}
