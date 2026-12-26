'use client';

import { useEffect, useState } from 'react';

import { currentUser } from '@/features/auth';
import { apiErrorMessage, listEvents } from '@/shared/api';

export function useOwnedEvents<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<{ data: T } | { error: string }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      data => {
        if (!controller.signal.aborted) setState({ data });
      },
      error => {
        if (!controller.signal.aborted) setState({ error: apiErrorMessage(error) });
      },
    );
    return () => controller.abort();
  }, [load, attempt]);

  return {
    state,
    retry() {
      setState(undefined);
      setAttempt(current => current + 1);
    },
  };
}

export async function loadOrganizerEvents(signal: AbortSignal) {
  const [user, events] = await Promise.all([currentUser(signal), listEvents(signal)]);
  return events.filter(event => event.ownerId === user.id);
}
