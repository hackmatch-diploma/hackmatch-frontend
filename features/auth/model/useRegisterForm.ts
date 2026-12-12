import { type SubmitEvent, useState } from 'react';

export const MIN_PASSWORD_LENGTH = 12;

export const registrationRoles = [
  { label: 'Participant', value: 'participant' },
  { label: 'Organizer', value: 'organizer' },
  { label: 'Judge', value: 'judge' },
] as const;

export function useRegisterForm() {
  const [notice, setNotice] = useState('');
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

    setNotice('Account creation is currently unavailable.');
  }

  function clearFeedback() {
    setConfirmationError('');
    setNotice('');
  }

  return { notice, confirmationError, submit, clearFeedback };
}
