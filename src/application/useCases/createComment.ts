/**
 * Use Case: Create Comment
 *
 * Creates a new comment or reply to a feedback.
 *
 * Business Rules:
 * - User must be authenticated
 * - Content must not exceed 250 characters
 * - Content must not be empty
 */

import { Comment } from '@/domain/models/Comment';
import { CommentRepository } from '@/domain/repositories/CommentRepository';

interface CreateCommentInput {
  feedbackId: string;
  userId: string;
  userName: string;
  userUsername: string;
  userAvatar?: string;
  content: string;
  replyingTo?: string;
}

export async function createComment(
  repository: CommentRepository,
  input: CreateCommentInput,
): Promise<Comment> {
  // Validation
  if (!input.feedbackId) {
    throw new Error('Feedback ID is required');
  }

  if (!input.userId) {
    throw new Error('User must be authenticated');
  }

  const trimmedContent = input.content.trim();

  if (!trimmedContent) {
    throw new Error('Comment content cannot be empty');
  }

  if (trimmedContent.length > 250) {
    throw new Error('Comment must not exceed 250 characters');
  }

  // Create comment
  return repository.create({
    feedbackId: input.feedbackId,
    authorId: input.userId,
    authorName: input.userName,
    authorUsername: input.userUsername,
    authorAvatar: input.userAvatar,
    content: trimmedContent,
    replyingTo: input.replyingTo,
  });
}
