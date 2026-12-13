'use client';

import { register } from '../api';

import { useAuthSubmit } from './useAuthSubmit';
import { registerSchema } from './validation';

export function useRegisterForm() {
  return useAuthSubmit(registerSchema, ({ email, password, fullName }) =>
    register({ email, password, fullName }),
  );
}
