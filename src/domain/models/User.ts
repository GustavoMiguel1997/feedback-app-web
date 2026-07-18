/**
 * Domain Model - Authenticated User
 *
 * A framework-agnostic representation of the signed-in user. The UI depends on
 * this shape instead of Firebase's `User`, keeping the auth provider swappable.
 */

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
