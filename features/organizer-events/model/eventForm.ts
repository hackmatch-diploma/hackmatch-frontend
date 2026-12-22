import type { EventInput, Hackathon } from '@/shared/api';

export const organizerEventsPath = '/organizer/hackathons';

export const dateFields = [
  { name: 'startsAt', label: 'Event starts' },
  { name: 'endsAt', label: 'Event ends' },
  { name: 'registrationDeadline', label: 'Registration closes' },
  { name: 'submissionDeadline', label: 'Submission deadline' },
] as const;

type DateField = (typeof dateFields)[number]['name'];

export function dateInput(value?: string) {
  return value ? new Date(value).toISOString().slice(0, 16) : '';
}

export function readEventForm(form: FormData, existing?: Hackathon): EventInput {
  const read = (field: string) => String(form.get(field) ?? '').trim();
  function date(field: DateField) {
    const value = read(field);
    return existing && value === dateInput(existing[field])
      ? existing[field]
      : new Date(value + ':00Z').toISOString();
  }

  return {
    title: read('title'),
    description: read('description'),
    rules: read('rules'),
    startsAt: date('startsAt'),
    endsAt: date('endsAt'),
    registrationDeadline: date('registrationDeadline'),
    submissionDeadline: date('submissionDeadline'),
    timezone: existing?.timezone ?? 'UTC',
    minTeamSize: Number(read('minTeamSize')),
    maxTeamSize: Number(read('maxTeamSize')),
    requiredRoles: existing?.requiredRoles ?? [],
    requiredSkills: existing?.requiredSkills ?? [],
    requireAvailability: existing?.requireAvailability ?? true,
  };
}

export function validateEvent(event: EventInput) {
  if (event.title.length < 2) return 'Enter a title with at least two characters.';
  if (event.minTeamSize > event.maxTeamSize)
    return 'Minimum team size must be at most the maximum.';
  if (event.requiredRoles.length > event.maxTeamSize)
    return 'Maximum team size must cover the existing required roles.';

  const starts = Date.parse(event.startsAt);
  const ends = Date.parse(event.endsAt);
  const registration = Date.parse(event.registrationDeadline);
  const submission = Date.parse(event.submissionDeadline);

  if (starts >= ends) return 'The event must end after it starts.';
  if (registration > starts) return 'Registration must close before or when the event starts.';
  if (submission < starts || submission > ends)
    return 'The submission deadline must fall during the event.';
}
