'use client';

import { Button } from '@/shared/ui';

import { useParticipantProfile } from '../model';

import { ProfileEditor } from './ProfileEditor';

export function ParticipantProfileForm() {
  const { state, retry } = useParticipantProfile();

  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-8">
      <h1 className="text-3xl font-bold tracking-tight">My profile</h1>
      <p className="text-secondary mt-2 text-sm">
        Tell us what you bring to a team and what you&apos;d like to work on.
      </p>
      {state.status === 'ready' && <ProfileEditor initialProfile={state.profile} />}
      {state.status === 'error' && (
        <div className="mt-6 space-y-3">
          <p className="text-error text-sm" role="alert">
            {state.message}
          </p>
          <Button variant="secondary" onClick={retry}>
            Try again
          </Button>
        </div>
      )}
      {state.status === 'loading' && (
        <p className="text-secondary mt-6 text-sm" role="status">
          Loading profile…
        </p>
      )}
    </div>
  );
}
