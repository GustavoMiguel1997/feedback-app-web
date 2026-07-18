/**
 * Use Cases: Authentication
 *
 * Orchestrate authentication through the AuthRepository. Basic input validation
 * lives here; provider-specific error mapping lives in the infrastructure layer.
 */

import { AuthUser } from '@/domain/models/User';
import { AuthRepository } from '@/domain/repositories/AuthRepository';

export async function loginUser(
  repository: AuthRepository,
  email: string,
  password: string,
): Promise<AuthUser> {
  if (!email || !password) {
    throw new Error('E-mail e senha são obrigatórios');
  }
  return repository.login(email, password);
}

export async function registerUser(
  repository: AuthRepository,
  email: string,
  password: string,
): Promise<AuthUser> {
  if (!email || !password) {
    throw new Error('E-mail e senha são obrigatórios');
  }
  return repository.register(email, password);
}

export function loginWithGoogle(
  repository: AuthRepository,
): Promise<AuthUser> {
  return repository.loginWithGoogle();
}

export function logoutUser(repository: AuthRepository): Promise<void> {
  return repository.logout();
}
