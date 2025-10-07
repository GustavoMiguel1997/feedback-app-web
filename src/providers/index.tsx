import { ConfigProvider } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { UserContext } from '@/contexts/UserContext';
import { routes } from '@/features/routes';
import { useAuthState } from '@/hooks/useAuthState';

import { theme } from './antTheme';
import { NotificationProvider } from './NotificationProvider';

const router = createBrowserRouter([{ path: '/', children: [...routes] }]);

export function Providers() {
  const user = useAuthState();

  return (
    <ConfigProvider theme={theme}>
      <NotificationProvider>
        <UserContext.Provider value={user}>
          <RouterProvider router={router} />
        </UserContext.Provider>
      </NotificationProvider>
    </ConfigProvider>
  );
}
