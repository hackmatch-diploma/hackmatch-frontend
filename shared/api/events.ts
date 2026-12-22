import { api } from './client';

export type EventInput = {
  title: string;
  description: string;
  rules: string;
  startsAt: string;
  endsAt: string;
  registrationDeadline: string;
  submissionDeadline: string;
  timezone: string;
  minTeamSize: number;
  maxTeamSize: number;
  requiredRoles: string[];
  requiredSkills: string[];
  requireAvailability: boolean;
};

export type Hackathon = EventInput & { id: string; ownerId: string };

export function eventEndpoint(id: string) {
  return '/events/' + encodeURIComponent(id);
}

export async function listEvents(signal: AbortSignal) {
  const pageSize = 100;
  const events: Hackathon[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data } = await api.get<Hackathon[]>('/events', {
      params: { limit: pageSize, offset },
      signal,
    });
    events.push(...data);
    if (data.length < pageSize) return events;
  }
}

export async function getEvent(id: string, signal: AbortSignal) {
  return (await api.get<Hackathon>(eventEndpoint(id), { signal })).data;
}

export async function saveEvent(event: EventInput, id?: string) {
  const response = id
    ? await api.put<Hackathon>(eventEndpoint(id), event)
    : await api.post<Hackathon>('/events', event);
  return response.data;
}
