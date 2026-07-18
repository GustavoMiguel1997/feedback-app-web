import { useEffect, useState } from 'react';

import { AuthUser } from '@/domain/models/User';
import { authRepository } from '@/infrastructure/firebase';

/**
 * Subscribes to the auth state. Redirects are handled declaratively by the
 * route guards (ProtectedRoute / PublicOnlyRoute), so this hook only exposes
 * the current user and whether the initial auth check is still in flight.
 */
export function useAuthState() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authRepository.onAuthChange((nextUser) => {
      setUser(nextUser);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return { user, isLoading };
}
