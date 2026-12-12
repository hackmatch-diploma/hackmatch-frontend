import { type SubmitEvent, useState } from 'react';

export function useLoginForm() {
  const [notice, setNotice] = useState('');

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('Login is currently unavailable.');
  }

  return {
    notice,
    submit,
    clearNotice: () => setNotice(''),
    requestReset: () => setNotice('Password reset is currently unavailable.'),
  };
}
