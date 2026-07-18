import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';

import { UserContext } from '@/contexts/UserContext';
import { AuthUser } from '@/domain/models/User';

import { ProtectedRoute, PublicOnlyRoute } from './RouteGuards';

const fakeUser: AuthUser = {
  uid: 'u1',
  email: 'user@example.com',
  displayName: 'User',
  photoURL: null,
};

function renderApp(
  user: AuthUser | null,
  isLoadingAuth: boolean,
  initialPath: string,
) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        children: [
          {
            element: <PublicOnlyRoute />,
            children: [{ path: 'login', element: <div>LOGIN PAGE</div> }],
          },
          {
            element: <ProtectedRoute />,
            children: [
              { path: 'suggestions', element: <div>SUGGESTIONS PAGE</div> },
              { path: 'app', element: <div>PROTECTED CONTENT</div> },
            ],
          },
        ],
      },
    ],
    { initialEntries: [initialPath] },
  );

  return render(
    <UserContext.Provider value={{ user, isLoadingAuth }}>
      <RouterProvider router={router} />
    </UserContext.Provider>,
  );
}

describe('ProtectedRoute', () => {
  it('shows a loading state while auth is resolving', () => {
    renderApp(null, true, '/app');
    expect(screen.queryByText('PROTECTED CONTENT')).not.toBeInTheDocument();
    expect(screen.queryByText('LOGIN PAGE')).not.toBeInTheDocument();
  });

  it('redirects to /login when there is no user', () => {
    renderApp(null, false, '/app');
    expect(screen.getByText('LOGIN PAGE')).toBeInTheDocument();
    expect(screen.queryByText('PROTECTED CONTENT')).not.toBeInTheDocument();
  });

  it('renders the protected content when authenticated', () => {
    renderApp(fakeUser, false, '/app');
    expect(screen.getByText('PROTECTED CONTENT')).toBeInTheDocument();
  });
});

describe('PublicOnlyRoute', () => {
  it('renders the login page when signed out', () => {
    renderApp(null, false, '/login');
    expect(screen.getByText('LOGIN PAGE')).toBeInTheDocument();
  });

  it('redirects an authenticated user away from /login to /suggestions', () => {
    renderApp(fakeUser, false, '/login');
    expect(screen.getByText('SUGGESTIONS PAGE')).toBeInTheDocument();
    expect(screen.queryByText('LOGIN PAGE')).not.toBeInTheDocument();
  });
});
