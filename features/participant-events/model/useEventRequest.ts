'use client';

import { useEffect, useState } from 'react';

import { apiErrorMessage } from '@/shared/api';

type LoadState<T> =
  { status: 'loading' } | { status: 'ready'; data: T } | { status: 'error'; message: string };

export function useEventRequest<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<LoadState<T>>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      data => {
        if (!controller.signal.aborted) setState({ status: 'ready', data });
      },
      error => {
        if (!controller.signal.aborted)
          setState({ status: 'error', message: apiErrorMessage(error) });
      },
    );

    return () => controller.abort();
  }, [load, attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt(value => value + 1);
  }

  return { state, retry };
}
