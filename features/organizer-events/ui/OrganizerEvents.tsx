'use client';

import { useCallback, useEffect, useState } from 'react';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';

import { currentUser } from '@/features/auth';
import { type Hackathon, apiErrorMessage, getEvent, listEvents } from '@/shared/api';
import { Button, ButtonLink } from '@/shared/ui';

import { organizerEventsPath } from '../model';

import { EventForm } from './EventForm';

function useOwnedEvents<T>(load: (signal: AbortSignal) => Promise<T>) {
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

async function loadOrganizerEvents(signal: AbortSignal) {
  const [user, events] = await Promise.all([currentUser(signal), listEvents(signal)]);
  return events.filter(event => event.ownerId === user.id);
}

export function OrganizerEvents() {
  const savedId = useSearchParams().get('saved');
  const { state, retry } = useOwnedEvents(loadOrganizerEvents);
  const [now] = useState(Date.now);
  const events = state && 'data' in state ? state.data : [];
  const active = events.filter(event => Date.parse(event.endsAt) > now);
  const past = events.filter(event => Date.parse(event.endsAt) <= now);

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Manage hackathons</h1>
        <Link
          href={organizerEventsPath + '/new'}
          className="bg-primary hover:bg-primary/90 inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white"
        >
          Create event
        </Link>
      </header>
      {savedId && events.some(event => event.id === savedId) && (
        <p role="status" className="text-primary text-sm font-medium">
          Event saved.
        </p>
      )}
      {!state && (
        <p role="status" className="text-secondary text-sm">
          Loading events…
        </p>
      )}
      {state && 'error' in state && <LoadError message={state.error} retry={retry} />}
      {state && 'data' in state && (
        <>
          <EventSection title="Active events" events={active} savedId={savedId} />
          {past.length > 0 && <EventSection title="Past events" events={past} savedId={savedId} />}
        </>
      )}
    </div>
  );
}

function EventSection({
  title,
  events,
  savedId,
}: {
  title: string;
  events: Hackathon[];
  savedId: string | null;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {events.length === 0 && <p className="text-secondary text-sm">No active events yet.</p>}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {events.map(event => (
          <li
            key={event.id}
            className="border-border bg-surface flex min-w-0 flex-col gap-3 rounded-xl border p-4"
          >
            <h3 className="font-semibold wrap-anywhere">{event.title}</h3>
            <p className="text-secondary text-sm">
              {new Intl.DateTimeFormat('en', {
                dateStyle: 'medium',
                timeZone: event.timezone,
              }).formatRange(new Date(event.startsAt), new Date(event.endsAt))}
            </p>
            {savedId === event.id && <p className="text-primary text-xs">Just saved</p>}
            <ButtonLink href={organizerEventsPath + '/' + encodeURIComponent(event.id)}>
              Edit<span className="sr-only"> {event.title}</span>
            </ButtonLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EditOrganizerEvent() {
  const { eventId } = useParams<{ eventId: string }>();
  const load = useCallback(
    async (signal: AbortSignal) => {
      const [user, event] = await Promise.all([currentUser(signal), getEvent(eventId, signal)]);
      return event.ownerId === user.id ? event : null;
    },
    [eventId],
  );
  const { state, retry } = useOwnedEvents(load);

  if (!state) return <p role="status">Loading event…</p>;
  if ('error' in state) return <LoadError message={state.error} retry={retry} />;
  if (!state.data) {
    return (
      <div className="space-y-3">
        <p role="alert">You can only edit events you own.</p>
        <Link href={organizerEventsPath} className="text-primary text-sm hover:underline">
          Back to events
        </Link>
      </div>
    );
  }
  return <EventForm event={state.data} />;
}

function LoadError({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div className="space-y-3">
      <p role="alert" className="text-error text-sm">
        {message}
      </p>
      <Button variant="secondary" onClick={retry}>
        Try again
      </Button>
    </div>
  );
}
