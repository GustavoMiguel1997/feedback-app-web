import { RouteObject } from 'react-router';

export const feedbackRoutes: RouteObject[] = [
  {
    path: '/feedback/:id',
    lazy: async () => ({
      Component: (await import('./containers/FeedbackDetail')).FeedbackDetail,
    }),
  },
  {
    path: '/new-feedback',
    lazy: async () => ({
      Component: (await import('./containers/NewFeedback/NewFeedback'))
        .NewFeedback,
    }),
  },
  {
    path: '/feedback/edit/:id',
    lazy: async () => ({
      Component: (await import('./containers/EditFeedback/EditFeedback'))
        .EditFeedback,
    }),
  },
];
