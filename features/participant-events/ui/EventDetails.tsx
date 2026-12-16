'use client';

import { useCallback, useState } from 'react';

import Link from 'next/link';
import { useParams } from 'next/navigation';

import { getEvent } from '../api';
import {
  eventsPath,
  formatEventDates,
  formatEventDeadline,
  formatTeamSize,
  getEventStatus,
  useEventRequest,
} from '../model';

import { EventBadge, EventLoadError } from './EventFeedback';
import { EventRegistration } from './EventRegistration';

export function EventDetails() {
  const { eventId } = useParams<{ eventId: string }>();
  const load = useCallback((signal: AbortSignal) => getEvent(eventId, signal), [eventId]);
  const { state, retry } = useEventRequest(load);
  const [now] = useState(Date.now);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-5 p-4 sm:p-8">
      <Link href={eventsPath} className="text-primary text-sm font-medium hover:underline">
        Back to events
      </Link>
      {state.status === 'loading' && (
        <p role="status" className="text-secondary text-sm">
          Loading event…
        </p>
      )}
      {state.status === 'error' && <EventLoadError message={state.message} retry={retry} />}
      {state.status === 'ready' &&
        (() => {
          const event = state.data;
          const status = getEventStatus(event, now);
          return (
            <>
              <header className="space-y-2">
                <EventBadge status={status} />
                <h1 className="text-3xl font-bold tracking-tight wrap-anywhere">{event.title}</h1>
                <p className="text-secondary text-sm">{formatEventDates(event)}</p>
              </header>
              <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <div className="border-border bg-surface space-y-5 rounded-xl border p-5">
                  {event.description && (
                    <section>
                      <h2 className="font-semibold">About this event</h2>
                      <p className="mt-2 text-sm wrap-anywhere whitespace-pre-wrap">
                        {event.description}
                      </p>
                    </section>
                  )}
                  <section>
                    <h2 className="font-semibold">Rules</h2>
                    <p className="mt-2 text-sm wrap-anywhere whitespace-pre-wrap">
                      {event.rules || 'No additional rules have been published.'}
                    </p>
                  </section>
                </div>
                <aside className="border-border bg-surface space-y-4 self-start rounded-xl border p-5">
                  <h2 className="font-semibold">Registration</h2>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-secondary">Team size</dt>
                      <dd>{formatTeamSize(event)}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Registration deadline</dt>
                      <dd>{formatEventDeadline(event.registrationDeadline, event.timezone)}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Submission deadline</dt>
                      <dd>{formatEventDeadline(event.submissionDeadline, event.timezone)}</dd>
                    </div>
                  </dl>
                  <EventRegistration eventId={event.id} open={status === 'Open'} />
                </aside>
              </div>
            </>
          );
        })()}
    </section>
  );
}
