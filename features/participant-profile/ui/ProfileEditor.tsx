import type { SubmitEvent } from 'react';

import { Button, Checkbox, CheckboxChips, TextField } from '@/shared/ui';

import {
  type ParticipantProfile,
  additionalPreferenceGroups,
  preferenceOptions,
  skillsGroup,
  useProfileEditor,
} from '../model';

import { ProfileSummary } from './ProfileSummary';

export function ProfileEditor({ initialProfile }: { initialProfile: ParticipantProfile }) {
  const { draft, saved, saveState, togglePreference, updateExperience, updateOptIn, save } =
    useProfileEditor(initialProfile);
  const pending = saveState.status === 'saving';

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void save();
  }

  function renderChips({
    field,
    label,
    options,
  }: typeof skillsGroup | (typeof additionalPreferenceGroups)[number]) {
    return (
      <CheckboxChips
        key={field}
        label={label}
        options={preferenceOptions(options, saved[field])}
        selected={draft[field]}
        onToggle={value => togglePreference(field, value)}
      />
    );
  }

  return (
    <form
      method="post"
      onSubmit={submit}
      className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-x-6"
    >
      <div className="space-y-2 lg:col-span-2 lg:flex lg:flex-wrap lg:items-center lg:justify-end lg:gap-3 lg:space-y-0">
        <p role="status" className="text-secondary text-sm empty:sr-only">
          {saveState.status === 'saved' && 'Profile saved.'}
        </p>
        <Button type="submit" pending={pending} className="w-full lg:w-auto">
          {pending ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
      <fieldset
        disabled={pending}
        className="border-border bg-surface min-w-0 space-y-5 rounded-xl border p-5"
      >
        <legend className="sr-only">Profile preferences</legend>
        {renderChips(skillsGroup)}
        <TextField
          label="Years of experience"
          type="number"
          min={0}
          max={30}
          step={1}
          required
          value={draft.experience}
          onChange={event => updateExperience(event.target.value)}
        />
        {additionalPreferenceGroups.map(renderChips)}
        <Checkbox
          checked={draft.matchingOptIn}
          onChange={event => updateOptIn(event.target.checked)}
        >
          Include me in automatic team matching
        </Checkbox>
        {draft.matchingOptIn &&
          (!draft.availability.length ||
            !draft.skills.length ||
            !draft.preferredRoles.length ||
            !draft.interests.length) && (
            <p role="status" className="text-secondary text-sm">
              Select a skill, role, interest and available day to be eligible for matching.
            </p>
          )}
        {saveState.status === 'error' && (
          <p role="alert" className="text-error text-sm">
            {saveState.message}
          </p>
        )}
      </fieldset>
      <ProfileSummary profile={saved} />
    </form>
  );
}
