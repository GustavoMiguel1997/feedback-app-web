import { ConfigProvider } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router';

function Root() {
  return <h1>ALO</h1>;
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
  },
]);

export function Providers() {
  return (
    <ConfigProvider theme={{}}>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
}
