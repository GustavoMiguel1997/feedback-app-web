/* eslint-disable @typescript-eslint/unbound-method -- asserting on vi.fn() mock methods */
import { describe, expect, it, vi } from 'vitest';

import { AuthUser } from '@/domain/models/User';
import { AuthRepository } from '@/domain/repositories/AuthRepository';

import { loginUser, loginWithGoogle, logoutUser, registerUser } from './auth';

const fakeUser: AuthUser = {
  uid: 'u1',
  email: 'user@example.com',
  displayName: 'User',
  photoURL: null,
};

function makeAuthRepo(
  overrides: Partial<AuthRepository> = {},
): AuthRepository {
  return {
    login: vi.fn().mockResolvedValue(fakeUser),
    register: vi.fn().mockResolvedValue(fakeUser),
    loginWithGoogle: vi.fn().mockResolvedValue(fakeUser),
    logout: vi.fn().mockResolvedValue(undefined),
    onAuthChange: vi.fn().mockReturnValue(() => undefined),
    ...overrides,
  };
}

describe('loginUser', () => {
  it('rejects when email or password is missing', async () => {
    const repo = makeAuthRepo();
    await expect(loginUser(repo, '', 'secret')).rejects.toThrow(
      /obrigatórios/,
    );
    await expect(loginUser(repo, 'a@b.com', '')).rejects.toThrow(
      /obrigatórios/,
    );
    expect(repo.login).not.toHaveBeenCalled();
  });

  it('delegates valid credentials to the repository', async () => {
    const repo = makeAuthRepo();
    const result = await loginUser(repo, 'a@b.com', 'secret');
    expect(repo.login).toHaveBeenCalledWith('a@b.com', 'secret');
    expect(result).toBe(fakeUser);
  });
});

describe('registerUser', () => {
  it('rejects when email or password is missing', async () => {
    const repo = makeAuthRepo();
    await expect(registerUser(repo, 'a@b.com', '')).rejects.toThrow(
      /obrigatórios/,
    );
    expect(repo.register).not.toHaveBeenCalled();
  });

  it('delegates valid credentials to the repository', async () => {
    const repo = makeAuthRepo();
    const result = await registerUser(repo, 'a@b.com', 'secret');
    expect(repo.register).toHaveBeenCalledWith('a@b.com', 'secret');
    expect(result).toBe(fakeUser);
  });
});

describe('loginWithGoogle', () => {
  it('delegates to the repository', async () => {
    const repo = makeAuthRepo();
    const result = await loginWithGoogle(repo);
    expect(repo.loginWithGoogle).toHaveBeenCalled();
    expect(result).toBe(fakeUser);
  });
});

describe('logoutUser', () => {
  it('delegates to the repository', async () => {
    const repo = makeAuthRepo();
    await logoutUser(repo);
    expect(repo.logout).toHaveBeenCalled();
  });
});
