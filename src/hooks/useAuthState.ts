import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';

import firebaseApp from '../firebase';

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const auth = getAuth(firebaseApp);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('AUTHE CHANGE');

      if (user) {
        console.log('IS LOGGED');
        setUser(user);
        return;
      }

      console.log('USER SIGNED OUT');
      setUser(null);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return user;
}
