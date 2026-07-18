import { RouteObject } from 'react-router';

export const suggestionsRoutes: RouteObject[] = [
  {
    path: '/suggestions',
    lazy: async () => ({
      Component: (await import('./containers/Suggestions')).Suggestions,
    }),
  },
];
