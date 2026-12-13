import { useEffect, useState } from 'react';

import { currentUser } from '@/features/auth/api';
import { apiErrorMessage, getToken } from '@/shared/api/client';

import { type User, isRole } from './roles';

type SessionState =
  | { status: 'loading' | 'signed-out' }
  | { status: 'ready'; user: User }
  | { status: 'error'; message: string };

export function useSession() {
  const [session, setSession] = useState<SessionState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSession() {
      try {
        if (!getToken()) {
          if (!controller.signal.aborted) setSession({ status: 'signed-out' });
          return;
        }

        const user = await currentUser(controller.signal);
        if (!isRole(user.role)) throw new Error('Unrecognized workspace role');
        if (!controller.signal.aborted) setSession({ status: 'ready', user });
      } catch (error) {
        if (!controller.signal.aborted) {
          setSession({ status: 'error', message: apiErrorMessage(error) });
        }
      }
    }

    void Promise.resolve().then(() => {
      if (!controller.signal.aborted) return loadSession();
    });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setSession({ status: 'loading' });
    setAttempt(current => current + 1);
  }

  return { session, retry };
}
