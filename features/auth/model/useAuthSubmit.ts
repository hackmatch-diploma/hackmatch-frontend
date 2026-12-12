import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { apiErrorMessage } from '@/shared/api/client';

export function useAuthSubmit() {
  const router = useRouter();
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);

  async function authenticate(request: () => Promise<unknown>) {
    if (pending) return;
    setPending(true);
    setNotice('');
    try {
      await request();
      router.replace('/');
    } catch (error) {
      setNotice(apiErrorMessage(error));
      setPending(false);
    }
  }
  return { authenticate, pending, notice, setNotice };
}
