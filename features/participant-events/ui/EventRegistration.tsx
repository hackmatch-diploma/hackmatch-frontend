'use client';

import { useCallback, useRef, useState } from 'react';

import { apiErrorMessage } from '@/shared/api';
import { Button } from '@/shared/ui';

import { isRegistered, registerForEvent } from '../api';
import { useEventRequest } from '../model';

type RegistrationState = 'idle' | 'pending' | 'success' | 'duplicate';

export function EventRegistration({ eventId, open }: { eventId: string; open: boolean }) {
  const load = useCallback((signal: AbortSignal) => isRegistered(eventId, signal), [eventId]);
  const { state, retry } = useEventRequest(load);
  const [registration, setRegistration] = useState<RegistrationState>('idle');
  const [error, setError] = useState('');
  const submitting = useRef(false);

  async function register() {
    if (submitting.current) return;
    submitting.current = true;
    setRegistration('pending');
    setError('');
    try {
      setRegistration(await registerForEvent(eventId));
    } catch (error) {
      setRegistration('idle');
      setError(apiErrorMessage(error));
    } finally {
      submitting.current = false;
    }
  }

  if (state.status === 'loading') {
    return (
      <p role="status" className="text-secondary text-sm">
        Checking registration…
      </p>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-error text-sm">
          {state.message}
        </p>
        <Button variant="secondary" onClick={retry}>
          Retry registration check
        </Button>
      </div>
    );
  }

  if (registration === 'success')
    return (
      <p role="status" className="text-primary font-semibold">
        You’re registered for this event.
      </p>
    );
  if (state.data || registration === 'duplicate')
    return (
      <p role="status" className="font-semibold">
        You’re already registered for this event.
      </p>
    );
  if (!open)
    return <p className="text-secondary text-sm">Registration is closed for this event.</p>;

  return (
    <div className="space-y-2">
      <Button onClick={register} pending={registration === 'pending'} className="w-full">
        {registration === 'pending' ? 'Registering…' : 'Register'}
      </Button>
      {error && (
        <p role="alert" className="text-error text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
