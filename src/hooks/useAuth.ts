/**
 * UI Hook: useAuth
 *
 * Exposes authentication actions to the UI. Wires use cases to the singleton
 * auth repository so components never touch infrastructure or business rules.
 */

import {
  loginUser,
  loginWithGoogle as loginWithGoogleUseCase,
  logoutUser,
  registerUser,
} from '@/application/useCases';
import { authRepository } from '@/infrastructure/firebase';

export function useAuth() {
  return {
    login: (email: string, password: string) =>
      loginUser(authRepository, email, password),
    register: (email: string, password: string) =>
      registerUser(authRepository, email, password),
    loginWithGoogle: () => loginWithGoogleUseCase(authRepository),
    logout: () => logoutUser(authRepository),
  };
}
