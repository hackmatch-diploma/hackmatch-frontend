'use client';

import { useEffect, useState } from 'react';

import { apiErrorMessage } from '@/shared/api';

import { getProfile } from '../api';

import type { ParticipantProfile } from './types';

type ProfileLoadState =
  | { status: 'loading' }
  | { status: 'ready'; profile: ParticipantProfile }
  | { status: 'error'; message: string };

export function useParticipantProfile() {
  const [state, setState] = useState<ProfileLoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getProfile(controller.signal)
      .then(profile => {
        if (!controller.signal.aborted) setState({ status: 'ready', profile });
      })
      .catch(error => {
        if (!controller.signal.aborted)
          setState({ status: 'error', message: apiErrorMessage(error) });
      });

    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt(current => current + 1);
  }

  return { state, retry };
}
