'use client';

import { login } from '../api';

import { useAuthSubmit } from './useAuthSubmit';
import { loginSchema } from './validation';

export function useLoginForm() {
  const { setNotice, ...form } = useAuthSubmit(loginSchema, ({ email, password, remember }) =>
    login({ email, password }, remember === 'on'),
  );
  return { ...form, requestReset: () => setNotice('Password reset is currently unavailable.') };
}
