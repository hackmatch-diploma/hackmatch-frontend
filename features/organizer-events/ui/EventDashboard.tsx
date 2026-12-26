'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { ButtonLink } from '@/shared/ui';

import { loadOrganizerEvents, organizerEventsPath, useOwnedEvents } from '../model';

import { LoadError } from './LoadError';
import { Registrations } from './Registrations';
import { TeamResults } from './TeamResults';

export function EventDashboard({ view }: { view: 'registrations' | 'teams' }) {
  const router = useRouter();
  const selectedId = useSearchParams().get('event');
  const { state, retry } = useOwnedEvents(loadOrganizerEvents);
  const title = view === 'registrations' ? 'Registrations' : 'Team formation';

  if (!state) return <p role="status">Loading your events…</p>;
  if ('error' in state) return <LoadError message={state.error} retry={retry} />;
  const events = state.data;
  const selected = selectedId ? events.find(item => item.id === selectedId) : events[0];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {events.length > 0 && (
          <label className="grid w-full min-w-0 gap-2 text-sm font-semibold sm:max-w-sm">
            Event
            <select
              value={selected?.id ?? ''}
              onChange={event =>
                router.push(
                  '/organizer/' + view + '?event=' + encodeURIComponent(event.target.value),
                )
              }
              className="border-border bg-surface h-11 min-w-0 rounded-lg border px-3 font-normal"
            >
              {!selected && (
                <option disabled value="">
                  Choose an event
                </option>
              )}
              {events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
            </select>
          </label>
        )}
      </header>
      {!events.length ? (
        <div className="max-w-sm space-y-3">
          <p>You have no events yet.</p>
          <ButtonLink href={organizerEventsPath + '/new'}>Create event</ButtonLink>
        </div>
      ) : !selected ? (
        <p role="alert">This event is unavailable. Choose an event you own.</p>
      ) : (
        <>
          <Link
            className="text-primary inline-block text-sm font-medium hover:underline"
            href={{
              pathname: view === 'teams' ? '/organizer/registrations' : '/organizer/teams',
              query: { event: selected.id },
            }}
          >
            {view === 'teams' ? 'Review registrations' : 'View teams'}
          </Link>
          {view === 'registrations' ? (
            <Registrations key={selected.id} eventId={selected.id} />
          ) : (
            <TeamResults key={selected.id} event={selected} />
          )}
        </>
      )}
    </div>
  );
}
