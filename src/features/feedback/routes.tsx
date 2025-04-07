import { RouteObject } from 'react-router';

import { FeedbackDetail } from './containers/FeedbackDetail';
import { NewFeedback } from './containers/NewFeedBacl/NewFeedback';

export const feedbackRoutes: RouteObject[] = [
  { path: '/feedback', Component: FeedbackDetail },
  { path: '/new-feedback', Component: NewFeedback },
];
