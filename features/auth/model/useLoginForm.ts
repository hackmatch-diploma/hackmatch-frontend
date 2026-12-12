import { type SubmitEvent } from 'react';

import { login } from '../api';

import { useAuthSubmit } from './useAuthSubmit';

export function useLoginForm() {
  const { authenticate, pending, notice, setNotice } = useAuthSubmit();

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim();
    const password = String(data.get('password'));
    return authenticate(() => login({ email, password }, data.has('remember')));
  }

  return {
    pending,
    notice,
    submit,
    clearNotice: () => setNotice(''),
    requestReset: () => setNotice('Password reset is currently unavailable.'),
  };
}
