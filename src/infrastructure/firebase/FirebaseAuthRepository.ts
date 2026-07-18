/**
 * Firebase Implementation of AuthRepository
 *
 * The ONLY auth file allowed to import the Firebase SDK. It wraps Firebase Auth
 * and maps both the user object and error codes into domain-friendly shapes.
 */

import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';

import { AuthUser } from '@/domain/models/User';
import { AuthRepository } from '@/domain/repositories/AuthRepository';
import firebaseApp from '@/firebase';

const firebaseErrorMessages: Record<string, string> = {
  'auth/user-not-found': 'Usuário não encontrado.',
  'auth/wrong-password': 'Senha incorreta.',
  'auth/email-already-in-use': 'E-mail já cadastrado.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
  'auth/invalid-credential': 'Credenciais inválidas.',
};

function isFirebaseAuthError(error: unknown): error is { code: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code: unknown }).code === 'string'
  );
}

function mapAuthError(error: unknown): Error {
  if (isFirebaseAuthError(error)) {
    return new Error(
      firebaseErrorMessages[error.code] ??
        'Ocorreu um erro. Tente novamente.',
    );
  }
  return error instanceof Error
    ? error
    : new Error('Ocorreu um erro. Tente novamente.');
}

export class FirebaseAuthRepository implements AuthRepository {
  private auth = getAuth(firebaseApp);

  private toAuthUser(user: User): AuthUser {
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
    };
  }

  async login(email: string, password: string): Promise<AuthUser> {
    try {
      const credential = await signInWithEmailAndPassword(
        this.auth,
        email,
        password,
      );
      return this.toAuthUser(credential.user);
    } catch (error) {
      throw mapAuthError(error);
    }
  }

  async register(email: string, password: string): Promise<AuthUser> {
    try {
      const credential = await createUserWithEmailAndPassword(
        this.auth,
        email,
        password,
      );
      return this.toAuthUser(credential.user);
    } catch (error) {
      throw mapAuthError(error);
    }
  }

  async loginWithGoogle(): Promise<AuthUser> {
    try {
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(this.auth, provider);
      return this.toAuthUser(credential.user);
    } catch (error) {
      throw mapAuthError(error);
    }
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  onAuthChange(callback: (user: AuthUser | null) => void): () => void {
    return onAuthStateChanged(this.auth, (user) => {
      callback(user ? this.toAuthUser(user) : null);
    });
  }
}
