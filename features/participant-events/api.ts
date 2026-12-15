import { isAxiosError } from 'axios';

import { api } from '@/shared/api';

import type { Hackathon } from './model/types';

const pageSize = 100;

function eventEndpoint(id: string) {
  return '/events/' + encodeURIComponent(id);
}

function errorCode(error: unknown) {
  return isAxiosError<{ error?: { code?: string } }>(error)
    ? error.response?.data?.error?.code
    : undefined;
}

export async function listEvents(signal: AbortSignal) {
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

export async function isRegistered(id: string, signal: AbortSignal) {
  try {
    await api.get(eventEndpoint(id) + '/registrations/me', { signal });
    return true;
  } catch (error) {
    if (errorCode(error) === 'REGISTRATION_NOT_FOUND') return false;
    throw error;
  }
}

export async function registerForEvent(id: string) {
  try {
    await api.post(eventEndpoint(id) + '/registrations');
    return 'success';
  } catch (error) {
    if (errorCode(error) === 'CONFLICT') return 'duplicate';
    throw error;
  }
}
