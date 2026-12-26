'use client';

import { useCallback, useRef, useState } from 'react';

import { type Hackathon, apiErrorMessage } from '@/shared/api';
import { Button } from '@/shared/ui';

import { applyProposal, getTeamResults, runMatching } from '../api';
import { type Strategy, useOwnedEvents } from '../model';

import { LoadError } from './LoadError';
import { TeamCards } from './TeamCards';

export function TeamResults({ event }: { event: Hackathon }) {
  const load = useCallback((signal: AbortSignal) => getTeamResults(event.id, signal), [event.id]);
  const { state, retry } = useOwnedEvents(load);
  const [strategy, setStrategy] = useState<Strategy>('weighted');
  const [pending, setPending] = useState<'run' | 'apply'>();
  const [error, setError] = useState('');
  const lock = useRef(false);

  async function perform(action: 'run' | 'apply', request: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setPending(action);
    setError('');
    try {
      await request();
      retry();
    } catch (error) {
      setError(apiErrorMessage(error));
    } finally {
      lock.current = false;
      setPending(undefined);
    }
  }

  if (!state) return <p role="status">Loading teams and matching results…</p>;
  if ('error' in state) return <LoadError message={state.error} retry={retry} />;
  const { teams, registrations, latest } = state.data;
  const available = registrations.filter(
    person =>
      person.status === 'registered' &&
      !teams.some(team => team.members.some(member => member.userId === person.userId)),
  );

  return (
    <section className="space-y-5">
      <div className="border-border bg-surface flex flex-wrap items-end gap-4 rounded-xl border p-5">
        <div className="mr-auto space-y-1 text-sm">
          <h2 className="text-lg font-semibold">Match participants</h2>
          <p>
            {event.minTeamSize}–{event.maxTeamSize} per team · {available.length} registered without
            a team
          </p>
          <p className="text-secondary">
            Only participants who opt in and complete their profile can be matched.
          </p>
          {event.requiredRoles.length > 0 && (
            <p className="wrap-anywhere">Required roles: {event.requiredRoles.join(', ')}</p>
          )}
          {event.requiredSkills.length > 0 && (
            <p className="wrap-anywhere">Target skills: {event.requiredSkills.join(', ')}</p>
          )}
          {event.requireAvailability && <p>Members must share an available time slot.</p>}
        </div>
        <label className="grid gap-2 text-sm font-medium max-sm:w-full">
          Strategy
          <select
            disabled={!!pending}
            className="border-border bg-surface h-11 rounded-lg border px-3"
            value={strategy}
            onChange={e => setStrategy(e.target.value as Strategy)}
          >
            <option value="weighted">Weighted</option>
            <option value="rule-based">Rule-based</option>
          </select>
        </label>
        <Button
          className="max-sm:w-full"
          disabled={!!pending || !available.length}
          pending={pending === 'run'}
          onClick={() => perform('run', () => runMatching(event, strategy))}
        >
          {pending === 'run' ? 'Matching…' : 'Run matching'}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-error text-sm">
          {error}
        </p>
      )}
      <TeamCards
        event={event}
        teams={teams}
        registrations={registrations}
        proposal={latest}
        pending={pending}
        onApply={id => perform('apply', () => applyProposal(event.id, id))}
      />
    </section>
  );
}
