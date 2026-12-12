import { type SubmitEvent, useState } from 'react';

import { register } from '../api';

import { useAuthSubmit } from './useAuthSubmit';

export const MIN_PASSWORD_LENGTH = 12;

export function useRegisterForm() {
  const { authenticate, pending, notice, setNotice } = useAuthSubmit();
  const [confirmationError, setConfirmationError] = useState('');

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get('password') !== data.get('confirm-password')) {
      setConfirmationError('Passwords must match.');
      form.querySelector<HTMLInputElement>('[name="confirm-password"]')?.focus();
      return;
    }

    const email = String(data.get('email')).trim();
    const password = String(data.get('password'));
    return authenticate(() =>
      register({ email, password, fullName: String(data.get('name')).trim() }),
    );
  }

  function clearFeedback() {
    setConfirmationError('');
    setNotice('');
  }

  return { pending, notice, confirmationError, submit, clearFeedback };
}
