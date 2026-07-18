/**
 * Domain Model - Comment Entity
 *
 * Represents comments and replies on feedback.
 *
 * Business Rules:
 * - Comments belong to a feedback
 * - Replies belong to a comment (nested structure)
 * - Maximum 250 characters
 * - Only author can delete their comment
 */

export interface Comment {
  id?: string;
  feedbackId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  createdAt: Date;
  replyingTo?: string; // username if it's a reply
}

export interface CreateCommentDTO {
  feedbackId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  replyingTo?: string;
}

export interface CommentWithReplies extends Comment {
  replies: Comment[];
}
