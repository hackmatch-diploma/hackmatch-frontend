import type { Hackathon } from './types';

export const eventsPath = '/participant/hackathons';
export const eventStatuses = ['Open', 'Upcoming', 'Closed'] as const;
export type EventStatus = (typeof eventStatuses)[number];

export function eventHref(id: string) {
  return eventsPath + '/' + encodeURIComponent(id);
}

export function getEventStatus(event: Hackathon, now: number): EventStatus {
  if (now <= Date.parse(event.registrationDeadline)) return 'Open';
  return now < Date.parse(event.startsAt) ? 'Upcoming' : 'Closed';
}

export function formatEventDates(event: Hackathon) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeZone: event.timezone,
  }).formatRange(new Date(event.startsAt), new Date(event.endsAt));
}

export function formatEventDeadline(value: string, timeZone: string) {
  return (
    new Intl.DateTimeFormat('en', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone,
    }).format(new Date(value)) +
    ' (' +
    timeZone +
    ')'
  );
}

export function formatTeamSize(event: Hackathon) {
  const { minTeamSize, maxTeamSize } = event;
  if (minTeamSize === maxTeamSize) return minTeamSize === 1 ? '1 person' : minTeamSize + ' people';
  return `${minTeamSize}–${maxTeamSize} people`;
}
