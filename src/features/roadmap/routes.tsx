import { RouteObject } from 'react-router';

export const roadmapRoutes: RouteObject[] = [
  {
    path: '/roadmap',
    lazy: async () => ({
      Component: (await import('./containers/Roadmap')).Roadmap,
    }),
  },
];
