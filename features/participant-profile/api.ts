import { api } from '@/shared/api';

import type { ParticipantProfile } from './model/types';

export async function getProfile(signal: AbortSignal) {
  const { data } = await api.get<ParticipantProfile>('/profile', { signal });
  return data;
}

export async function saveProfile(payload: ParticipantProfile) {
  const { data } = await api.put<ParticipantProfile>('/profile', payload);
  return data;
}
