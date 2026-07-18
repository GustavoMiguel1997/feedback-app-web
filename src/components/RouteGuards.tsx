/**
 * Router-based auth guards.
 *
 * Replace the imperative `window.location.href` redirects with declarative,
 * client-side navigation. Both guards wait for the auth state to resolve before
 * deciding, so there is no premature redirect or flicker on first load.
 */

import { Flex, Spin } from 'antd';
import { Navigate, Outlet } from 'react-router';

import { useAuthLoading, useUser } from '@/contexts/UserContext';

function AuthLoading() {
  return (
    <Flex justify="center" align="center" style={{ minHeight: '100vh' }}>
      <Spin size="large" />
    </Flex>
  );
}

/**
 * Only allows access when authenticated; otherwise redirects to /login.
 */
export function ProtectedRoute() {
  const user = useUser();
  const isLoading = useAuthLoading();

  if (isLoading) return <AuthLoading />;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}

/**
 * Only allows access when NOT authenticated (login/register); otherwise
 * redirects an already-signed-in user to the suggestions page.
 */
export function PublicOnlyRoute() {
  const user = useUser();
  const isLoading = useAuthLoading();

  if (isLoading) return <AuthLoading />;
  if (user) return <Navigate to="/suggestions" replace />;

  return <Outlet />;
}
