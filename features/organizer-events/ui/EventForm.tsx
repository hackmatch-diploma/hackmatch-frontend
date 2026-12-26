'use client';

import { type SubmitEvent, useRef, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { type Hackathon, apiErrorMessage, saveEvent } from '@/shared/api';
import { Button, Checkbox, TextField } from '@/shared/ui';

import { dateFields, dateInput, organizerEventsPath, readEventForm, validateEvent } from '../model';

export function EventForm({ event }: { event?: Hackathon }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const saving = useRef(false);

  async function submit(submission: SubmitEvent<HTMLFormElement>) {
    submission.preventDefault();
    if (saving.current) return;
    const values = readEventForm(new FormData(submission.currentTarget), event);
    const validationError = validateEvent(values);
    if (validationError) {
      setError(validationError);
      return;
    }

    saving.current = true;
    setPending(true);
    setError('');
    try {
      const saved = await saveEvent(values, event?.id);
      router.replace(organizerEventsPath + '?saved=' + encodeURIComponent(saved.id));
    } catch (error) {
      setError(apiErrorMessage(error));
      saving.current = false;
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={submit} className="space-y-5">
      <Link href={organizerEventsPath} className="text-primary text-sm font-medium hover:underline">
        Back to events
      </Link>
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {event ? 'Edit event' : 'Create an event'}
          </h1>
          <p className="text-secondary mt-2 text-sm">
            Set the details participants will see in the event directory.
          </p>
        </div>
        <Button type="submit" pending={pending} className="shrink-0">
          {pending ? 'Saving…' : 'Save event'}
        </Button>
      </header>
      {error && (
        <p role="alert" className="text-error text-sm">
          {error}
        </p>
      )}
      <fieldset
        disabled={pending}
        className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      >
        <legend className="sr-only">Event settings</legend>
        <section className="border-border bg-surface min-w-0 space-y-4 rounded-xl border p-4 sm:p-5">
          <h2 className="font-semibold">Event details</h2>
          <TextField
            name="title"
            label="Event title"
            defaultValue={event?.title}
            required
            minLength={2}
            maxLength={150}
          />
          <EventTextArea name="description" label="Description" value={event?.description} />
          <p className="text-secondary text-xs">Enter dates and times in UTC.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {dateFields.map(({ name, label }) => (
              <TextField
                key={name}
                name={name}
                label={label}
                type="datetime-local"
                defaultValue={dateInput(event?.[name])}
                required
              />
            ))}
          </div>
        </section>
        <section className="border-border bg-surface min-w-0 space-y-4 rounded-xl border p-4 sm:p-5">
          <h2 className="font-semibold">Team constraints</h2>
          <div className="grid grid-cols-2 gap-3">
            <TextField
              name="minTeamSize"
              label="Minimum"
              type="number"
              defaultValue={event?.minTeamSize ?? 3}
              min={1}
              max={20}
              required
            />
            <TextField
              name="maxTeamSize"
              label="Maximum"
              type="number"
              defaultValue={event?.maxTeamSize ?? 4}
              min={1}
              max={20}
              required
            />
          </div>
          <TextField
            label="Required roles"
            name="requiredRoles"
            defaultValue={event?.requiredRoles.join(', ')}
            hint="One person per role. Separate roles with commas, e.g. frontend, backend, design."
          />
          <TextField
            label="Target skills"
            name="requiredSkills"
            defaultValue={event?.requiredSkills.join(', ')}
            hint="Separate skills with commas, e.g. react, python, node. Missing skills lower the match score."
          />
          <Checkbox name="requireAvailability" defaultChecked={event?.requireAvailability ?? true}>
            Require shared availability
          </Checkbox>
          <EventTextArea name="rules" label="Rules" value={event?.rules} />
        </section>
      </fieldset>
    </form>
  );
}

function EventTextArea({ name, label, value }: { name: string; label: string; value?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <textarea
        name={name}
        defaultValue={value}
        maxLength={10000}
        rows={4}
        className="border-border bg-surface focus:outline-primary w-full rounded-lg border p-3 text-base font-normal focus:outline-2 sm:text-sm"
      />
    </label>
  );
}
