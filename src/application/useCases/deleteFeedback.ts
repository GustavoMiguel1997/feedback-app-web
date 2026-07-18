/**
 * Use Case: Delete Feedback
 */

import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function deleteFeedback(
  repository: FeedbackRepository,
  feedbackId: string,
  userId: string,
): Promise<void> {
  if (!feedbackId) {
    throw new Error('Feedback ID is required');
  }

  // Verify feedback exists and user is the author
  const feedback = await repository.getById(feedbackId);
  if (!feedback) {
    throw new Error('Feedback not found');
  }

  if (feedback.authorId !== userId) {
    throw new Error('You can only delete your own feedback');
  }

  await repository.delete(feedbackId);
}
