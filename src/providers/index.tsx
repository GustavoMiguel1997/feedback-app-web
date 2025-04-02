import { ConfigProvider } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { routes } from '@/features/routes';

import { theme } from './antTheme';

const router = createBrowserRouter([{ path: '/', children: [...routes] }]);

export function Providers() {
  return (
    <ConfigProvider theme={theme}>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
}
