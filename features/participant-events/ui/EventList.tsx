'use client';

import { useState } from 'react';

import { ButtonLink, TextField } from '@/shared/ui';

import { listEvents } from '../api';
import {
  type EventStatus,
  eventHref,
  eventStatuses,
  formatEventDates,
  formatTeamSize,
  getEventStatus,
  useEventRequest,
} from '../model';

import { EventBadge, EventLoadError } from './EventFeedback';

export function EventList() {
  const { state, retry } = useEventRequest(listEvents);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<EventStatus | 'All'>('All');
  const [now] = useState(Date.now);
  const query = search.trim().toLowerCase();
  const events =
    state.status === 'ready'
      ? state.data
          .map(event => ({ event, status: getEventStatus(event, now) }))
          .filter(
            ({ event, status }) =>
              (filter === 'All' || status === filter) && event.title.toLowerCase().includes(query),
          )
      : [];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-5 p-4 sm:p-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Find your next challenge</h1>
        <p className="text-secondary mt-2 text-sm">
          Discover hackathons and register to take part.
        </p>
      </header>
      <TextField
        label="Search events"
        type="search"
        placeholder="Search by title"
        value={search}
        onChange={event => setSearch(event.target.value)}
      />
      <div
        role="group"
        aria-label="Filter events by status"
        className="border-border flex flex-wrap gap-1 rounded-lg border p-1"
      >
        {(['All', ...eventStatuses] as const).map(status => (
          <button
            key={status}
            type="button"
            aria-pressed={filter === status}
            onClick={() => setFilter(status)}
            className="text-secondary hover:bg-surface aria-pressed:bg-surface aria-pressed:text-primary rounded-md px-3 py-2 text-sm aria-pressed:font-semibold"
          >
            {status}
          </button>
        ))}
      </div>
      {state.status === 'loading' && (
        <p role="status" className="text-secondary text-sm">
          Loading events…
        </p>
      )}
      {state.status === 'error' && <EventLoadError message={state.message} retry={retry} />}
      {state.status === 'ready' && (
        <>
          <p role="status" className="text-secondary text-sm">
            {events.length === 0
              ? 'No events found.'
              : `${events.length} ${events.length === 1 ? 'event' : 'events'}`}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {events.map(({ event, status }) => (
              <li
                key={event.id}
                className="border-border bg-surface flex min-w-0 flex-col gap-3 rounded-xl border p-5"
              >
                <EventBadge status={status} />
                <div>
                  <h2 className="text-lg font-semibold wrap-anywhere">{event.title}</h2>
                  <p className="text-secondary mt-1 text-sm">{formatEventDates(event)}</p>
                </div>
                <p className="text-secondary text-sm">{formatTeamSize(event)} per team</p>
                {event.description && (
                  <p className="line-clamp-3 text-sm wrap-anywhere">{event.description}</p>
                )}
                <div className="mt-auto pt-1">
                  <ButtonLink href={eventHref(event.id)}>
                    View event<span className="sr-only">: {event.title}</span>
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
