import { createContext, useContext } from 'react';

import { AuthUser } from '@/domain/models/User';

interface UserContextValue {
  user: AuthUser | null;
  isLoadingAuth: boolean;
}

export const UserContext = createContext<UserContextValue>({
  user: null,
  isLoadingAuth: true,
});

export function useUser() {
  const context = useContext(UserContext);
  return context.user;
}

export function useAuthLoading() {
  const context = useContext(UserContext);
  return context.isLoadingAuth;
}
