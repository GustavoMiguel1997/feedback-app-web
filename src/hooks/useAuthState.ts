import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';

import firebaseApp from '../firebase';

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const auth = getAuth(firebaseApp);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        redirectToLogin();
        return;
      }

      setUser(null);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  function redirectToLogin() {
    if (location.pathname === '/' || location.pathname === '/login') {
      window.location.href = '/suggestions';
    }
  }

  return user;
}
