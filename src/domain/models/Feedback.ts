/**
 * Domain Model - Feedback Entity
 *
 * This is a clean domain model with no infrastructure dependencies.
 * It represents the core business entity.
 */

export enum FeedbackCategory {
  FEATURE = 'feature',
  UI = 'ui',
  UX = 'ux',
  ENHANCEMENT = 'enhancement',
  BUG = 'bug',
}

export enum FeedbackStatus {
  SUGGESTION = 'suggestion',
  PLANNED = 'planned',
  IN_PROGRESS = 'in-progress',
  LIVE = 'live',
}

export interface Feedback {
  id?: string;
  authorId: string;
  title: string;
  category: FeedbackCategory;
  status: FeedbackStatus;
  detail: string;
  createdAt: Date;
  updatedAt: Date;
  upvoteCount: number;
}

export interface CreateFeedbackDTO {
  authorId: string;
  title: string;
  category: FeedbackCategory;
  detail: string;
}

export interface FeedbackWithUpvote extends Feedback {
  userHasUpvoted?: boolean;
}

export interface FeedbackWithMeta extends FeedbackWithUpvote {
  commentCount: number;
}
