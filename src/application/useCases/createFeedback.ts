/**
 * Use Case: Create Feedback
 *
 * This use case orchestrates feedback creation.
 *
 * Business Rules:
 * - Title must be provided and trimmed
 * - Detail must be provided and trimmed
 * - Author must be authenticated
 * - New feedbacks always start as SUGGESTION status
 * - Upvote count starts at 0
 */

import {
  CreateFeedbackDTO,
  Feedback,
  FeedbackCategory,
} from '@/domain/models/Feedback';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

interface CreateFeedbackInput {
  authorId: string;
  title: string;
  category: FeedbackCategory;
  detail: string;
}

export async function createFeedback(
  repository: FeedbackRepository,
  input: CreateFeedbackInput,
): Promise<Feedback> {
  // Business rules validation
  if (!input.authorId) {
    throw new Error('Author ID is required');
  }

  if (!input.title || input.title.trim().length < 3) {
    throw new Error('Title must be at least 3 characters');
  }

  if (!input.detail || input.detail.trim().length < 10) {
    throw new Error('Detail must be at least 10 characters');
  }

  // Prepare DTO
  const feedbackDTO: CreateFeedbackDTO = {
    authorId: input.authorId,
    title: input.title.trim(),
    category: input.category,
    detail: input.detail.trim(),
  };

  // Call repository
  return repository.create(feedbackDTO);
}
