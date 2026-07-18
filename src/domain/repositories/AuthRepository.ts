/**
 * Domain Repository Interface - Authentication
 *
 * Defines the contract for authentication operations. Any implementation
 * (Firebase, REST API, etc.) must fulfill this contract, and the UI only ever
 * depends on this interface via use cases.
 */

import { AuthUser } from '../models/User';

export interface AuthRepository {
  /**
   * Sign in with email and password. Rejects with a friendly Error message.
   */
  login(email: string, password: string): Promise<AuthUser>;

  /**
   * Create a new account with email and password.
   */
  register(email: string, password: string): Promise<AuthUser>;

  /**
   * Sign in through the Google popup flow.
   */
  loginWithGoogle(): Promise<AuthUser>;

  /**
   * Sign the current user out.
   */
  logout(): Promise<void>;

  /**
   * Subscribe to auth state changes. Returns an unsubscribe function.
   */
  onAuthChange(callback: (user: AuthUser | null) => void): () => void;
}
