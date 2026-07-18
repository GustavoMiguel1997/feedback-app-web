/**
 * Use Case: Get Comment Count
 *
 * Gets the total number of comments (including replies) for a feedback.
 */

import { CommentRepository } from '@/domain/repositories/CommentRepository';

export async function getCommentCount(
  repository: CommentRepository,
  feedbackId: string,
): Promise<number> {
  if (!feedbackId) {
    return 0;
  }

  return repository.getCommentCount(feedbackId);
}
