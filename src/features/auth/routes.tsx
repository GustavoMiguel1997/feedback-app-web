import { RouteObject } from 'react-router';

export const authRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => ({ Component: (await import('./containers/Login')).Login }),
  },
  {
    path: '/login',
    lazy: async () => ({ Component: (await import('./containers/Login')).Login }),
  },
  {
    path: '/register',
    lazy: async () => ({
      Component: (await import('./containers/Register')).Register,
    }),
  },
];
