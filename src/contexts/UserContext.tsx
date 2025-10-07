import { User } from 'firebase/auth';
import { createContext, useContext } from 'react';

export const UserContext = createContext<User | null>(null);

export function useUser() {
  return useContext(UserContext);
}
