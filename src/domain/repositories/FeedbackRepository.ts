/**
 * Domain Repository Interface - Feedback
 *
 * This interface defines the contract for feedback data operations.
 * It belongs to the domain layer and knows nothing about infrastructure.
 *
 * Any implementation (Firebase, REST API, LocalStorage) must fulfill this contract.
 */

import {
  CreateFeedbackDTO,
  Feedback,
  FeedbackWithUpvote,
} from '../models/Feedback';

export interface FeedbackRepository {
  /**
   * Get all feedbacks ordered by creation date (newest first)
   */
  getAll(): Promise<Feedback[]>;

  /**
   * Get all feedbacks with user upvote status
   */
  getAllWithUserUpvote(userId: string): Promise<FeedbackWithUpvote[]>;

  /**
   * Get a single feedback by ID
   */
  getById(id: string): Promise<Feedback | null>;

  /**
   * Create a new feedback
   */
  create(data: CreateFeedbackDTO): Promise<Feedback>;

  /**
   * Update an existing feedback
   */
  update(id: string, data: Partial<Feedback>): Promise<void>;

  /**
   * Delete a feedback
   */
  delete(id: string): Promise<void>;

  /**
   * Toggle upvote on a feedback
   */
  toggleUpvote(feedbackId: string, userId: string): Promise<void>;
}
