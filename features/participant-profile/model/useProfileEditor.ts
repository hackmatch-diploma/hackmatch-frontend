'use client';

import { useRef, useState } from 'react';

import { apiErrorMessage } from '@/shared/api';

import { saveProfile } from '../api';

import type { ParticipantProfile, PreferenceField, ProfilePreferences } from './types';

type ProfileDraft = Omit<ProfilePreferences, 'experience'> & { experience: string };

type SaveState = { status: 'idle' | 'saving' | 'saved' } | { status: 'error'; message: string };

function createDraft(profile: ParticipantProfile): ProfileDraft {
  const { skills, experience, preferredRoles, interests, availability, matchingOptIn } = profile;
  return {
    skills,
    experience: String(experience),
    preferredRoles,
    interests,
    availability,
    matchingOptIn,
  };
}

export function useProfileEditor(initialProfile: ParticipantProfile) {
  const [saved, setSaved] = useState(initialProfile);
  const [draft, setDraft] = useState(() => createDraft(initialProfile));
  const [saveState, setSaveState] = useState<SaveState>({ status: 'idle' });
  const saving = useRef(false);

  function togglePreference(field: PreferenceField, value: string) {
    setSaveState({ status: 'idle' });
    setDraft(current => {
      const selected = current[field];
      return {
        ...current,
        [field]: selected.includes(value)
          ? selected.filter(item => item !== value)
          : [...selected, value],
      };
    });
  }

  function updateExperience(experience: string) {
    setSaveState({ status: 'idle' });
    setDraft(current => ({ ...current, experience }));
  }

  function updateOptIn(matchingOptIn: boolean) {
    setSaveState({ status: 'idle' });
    setDraft(current => ({ ...current, matchingOptIn }));
  }

  async function save() {
    if (saving.current) return;
    saving.current = true;
    setSaveState({ status: 'saving' });

    try {
      const updated = await saveProfile({ ...draft, experience: Number(draft.experience) });
      setSaved(updated);
      setDraft(createDraft(updated));
      setSaveState({ status: 'saved' });
    } catch (error) {
      setSaveState({ status: 'error', message: apiErrorMessage(error) });
    } finally {
      saving.current = false;
    }
  }

  return { draft, saved, saveState, togglePreference, updateExperience, updateOptIn, save };
}
