/* eslint-disable @typescript-eslint/unbound-method -- asserting on vi.fn() mock methods */
import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/infrastructure/firebase', () => ({
  authRepository: {
    login: vi.fn().mockResolvedValue({ uid: 'u1' }),
    register: vi.fn().mockResolvedValue({ uid: 'u1' }),
    loginWithGoogle: vi.fn().mockResolvedValue({ uid: 'u1' }),
    logout: vi.fn().mockResolvedValue(undefined),
  },
  feedbackRepository: {},
  commentRepository: {},
}));

import { authRepository } from '@/infrastructure/firebase';

import { useAuth } from './useAuth';

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('delegates login to the auth repository', async () => {
    const { result } = renderHook(() => useAuth());
    await result.current.login('a@b.com', 'secret');
    expect(authRepository.login).toHaveBeenCalledWith('a@b.com', 'secret');
  });

  it('delegates register to the auth repository', async () => {
    const { result } = renderHook(() => useAuth());
    await result.current.register('a@b.com', 'secret');
    expect(authRepository.register).toHaveBeenCalledWith('a@b.com', 'secret');
  });

  it('delegates google login to the auth repository', async () => {
    const { result } = renderHook(() => useAuth());
    await result.current.loginWithGoogle();
    expect(authRepository.loginWithGoogle).toHaveBeenCalled();
  });

  it('delegates logout to the auth repository', async () => {
    const { result } = renderHook(() => useAuth());
    await result.current.logout();
    expect(authRepository.logout).toHaveBeenCalled();
  });
});
