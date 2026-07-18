import { ConfigProvider } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { NotFound } from '@/components/NotFound/NotFound';
import { ProtectedRoute, PublicOnlyRoute } from '@/components/RouteGuards';
import { UserContext } from '@/contexts/UserContext';
import { protectedRoutes, publicRoutes } from '@/features/routes';
import { useAuthState } from '@/hooks/useAuthState';

import { theme } from './antTheme';
import { NotificationProvider } from './NotificationProvider';
import { ReactQueryProvider } from './ReactQueryProvider';

const router = createBrowserRouter([
  {
    path: '/',
    children: [
      { element: <PublicOnlyRoute />, children: publicRoutes },
      { element: <ProtectedRoute />, children: protectedRoutes },
      { path: '*', Component: NotFound },
    ],
  },
]);

export function Providers() {
  const { user, isLoading } = useAuthState();

  return (
    <ReactQueryProvider>
      <ConfigProvider theme={theme}>
        <NotificationProvider>
          <UserContext.Provider value={{ user, isLoadingAuth: isLoading }}>
            <RouterProvider router={router} />
          </UserContext.Provider>
        </NotificationProvider>
      </ConfigProvider>
    </ReactQueryProvider>
  );
}
