import { api } from '@/shared/api';

import type { ParticipantProfile, ProfilePreferences } from './model/types';

export async function getProfile(signal: AbortSignal) {
  const { data } = await api.get<ParticipantProfile>('/profile', { signal });
  return data;
}

export async function saveProfile(current: ParticipantProfile, preferences: ProfilePreferences) {
  const payload: ParticipantProfile = {
    ...preferences,
    availability: current.availability,
    matchingOptIn: current.matchingOptIn,
  };
  const { data } = await api.put<ParticipantProfile>('/profile', payload);
  return data;
}
