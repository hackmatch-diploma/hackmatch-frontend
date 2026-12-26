import { isAxiosError } from 'axios';

import { api, eventEndpoint } from '@/shared/api';

export { getEvent, listEvents } from '@/shared/api';

function errorCode(error: unknown) {
  return isAxiosError<{ error?: { code?: string } }>(error)
    ? error.response?.data?.error?.code
    : undefined;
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
