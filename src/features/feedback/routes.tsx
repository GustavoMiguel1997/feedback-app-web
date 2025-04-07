import { RouteObject } from 'react-router';

import { EditFeedback } from './containers/EditFeedback/EditFeedback';
import { FeedbackDetail } from './containers/FeedbackDetail';
import { NewFeedback } from './containers/NewFeedback/NewFeedback';

export const feedbackRoutes: RouteObject[] = [
  { path: '/feedback', Component: FeedbackDetail },
  { path: '/new-feedback', Component: NewFeedback },
  { path: '/edit-feedback', Component: EditFeedback },
];
