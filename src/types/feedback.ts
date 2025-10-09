import { Timestamp } from 'firebase/firestore';

export enum EFeedbackCategory {
  FEATURE = 'feature',
  UI = 'ui',
  UX = 'ux',
  ENHANCEMENT = 'enhancement',
  BUG = 'bug',
}

export enum EFeedBackStatus {
  SUGGESTION = 'suggestion',
  PLANNED = 'planned',
  IN_PROGRESS = 'in-progress',
  LIVE = 'live',
}

export interface TFeedback {
  authorId: string;
  title: string;
  category: EFeedbackCategory;
  status: EFeedBackStatus.SUGGESTION;
  detail: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  upvoteCount: number;
}
