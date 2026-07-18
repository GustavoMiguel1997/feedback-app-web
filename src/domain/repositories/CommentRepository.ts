/**
 * Domain Repository Interface - Comment
 *
 * Defines the contract for comment data operations.
 */

import {
  Comment,
  CommentWithReplies,
  CreateCommentDTO,
} from '../models/Comment';

export interface CommentRepository {
  /**
   * Get all comments for a feedback, including replies
   */
  getByFeedbackId(feedbackId: string): Promise<CommentWithReplies[]>;

  /**
   * Create a new comment or reply
   */
  create(data: CreateCommentDTO): Promise<Comment>;

  /**
   * Delete a comment
   */
  delete(commentId: string): Promise<void>;

  /**
   * Get total comment count for a feedback (including replies)
   */
  getCommentCount(feedbackId: string): Promise<number>;
}
