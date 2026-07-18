/**
 * Use Case: Update Feedback
 */

import { Feedback } from '@/domain/models/Feedback';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function updateFeedback(
  repository: FeedbackRepository,
  feedbackId: string,
  userId: string,
  updates: Partial<Feedback>,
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
    throw new Error('You can only update your own feedback');
  }

  await repository.update(feedbackId, updates);
}
