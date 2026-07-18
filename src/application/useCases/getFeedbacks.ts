/**
 * Use Case: Get All Feedbacks
 *
 * This use case orchestrates the business logic for fetching feedbacks.
 * It receives the repository as a dependency and applies any business rules.
 *
 * Rules:
 * - Must NOT import Firebase
 * - Must receive repository as parameter
 * - Can apply business rules (filtering, sorting, validation)
 * - Returns domain models
 */

import { Feedback } from '@/domain/models/Feedback';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

export async function getFeedbacks(
  repository: FeedbackRepository,
): Promise<Feedback[]> {
  // Business logic can be applied here
  // For example: filter by status, apply permissions, etc.

  const feedbacks = await repository.getAll();

  // Example of business rule: only return feedbacks with content
  return feedbacks.filter((feedback) => feedback.title && feedback.detail);
}
