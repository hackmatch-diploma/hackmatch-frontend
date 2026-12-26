'use client';

import { useCallback, useState } from 'react';

import { Button } from '@/shared/ui';

import { getRegistrations } from '../api';
import { type Registration, useOwnedEvents } from '../model';

import { LoadError } from './LoadError';

export function Registrations({ eventId }: { eventId: string }) {
  const load = useCallback((signal: AbortSignal) => getRegistrations(eventId, signal), [eventId]);
  const { state, retry } = useOwnedEvents(load);

  if (!state) return <p role="status">Loading registrations…</p>;
  if ('error' in state) return <LoadError message={state.error} retry={retry} />;
  if (!state.data.length) return <p className="text-secondary">No registrations yet.</p>;

  return <RegistrationTable people={state.data} />;
}

function RegistrationTable({ people }: { people: Registration[] }) {
  const [skill, setSkill] = useState('');
  const [role, setRole] = useState('');
  const rows = people.filter(
    person =>
      (!skill || person.skills.includes(skill)) && (!role || person.preferredRoles.includes(role)),
  );

  return (
    <section className="min-w-0 space-y-4">
      <div className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <Filter
          label="Skill"
          value={skill}
          values={people.flatMap(person => person.skills)}
          onChange={setSkill}
        />
        <Filter
          label="Preferred role"
          value={role}
          values={people.flatMap(person => person.preferredRoles)}
          onChange={setRole}
        />
        <Button
          variant="secondary"
          disabled={!skill && !role}
          onClick={() => {
            setRole('');
            setSkill('');
          }}
        >
          Clear filters
        </Button>
      </div>
      <p role="status" className="text-secondary text-sm">
        Showing {rows.length} of {people.length} registrations
      </p>
      {rows.length ? (
        <div className="border-border bg-surface overflow-hidden rounded-xl border">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">Registered participants</caption>
            <thead className="bg-background text-secondary max-lg:sr-only">
              <tr>
                {['Participant', 'Skills', 'Preferred roles', 'Availability', 'Matching'].map(
                  label => (
                    <th key={label} scope="col" className="p-4 font-medium">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-border divide-y max-lg:block">
              {rows.map(person => (
                <tr
                  key={person.userId}
                  className="align-top wrap-anywhere max-lg:block max-lg:space-y-2 max-lg:p-4"
                >
                  <th scope="row" className="font-semibold max-lg:block lg:p-4">
                    {person.fullName}
                    {person.status !== 'registered' && (
                      <span className="text-secondary block text-xs font-normal capitalize">
                        {person.status}
                      </span>
                    )}
                  </th>
                  <Cell label="Skills">{person.skills.join(', ')}</Cell>
                  <Cell label="Preferred roles">{person.preferredRoles.join(', ')}</Cell>
                  <Cell label="Availability">{person.availability.join(', ')}</Cell>
                  <Cell label="Matching">{person.matchingOptIn ? 'Opted in' : 'Opted out'}</Cell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No registrations match these filters.</p>
      )}
    </section>
  );
}

function Cell({ label, children }: { label: string; children: string }) {
  return (
    <td className="max-lg:grid max-lg:grid-cols-[7rem_1fr] max-lg:gap-2 lg:p-4">
      <span aria-hidden="true" className="text-secondary lg:hidden">
        {label}
      </span>
      <span>{children || '—'}</span>
    </td>
  );
}

function Filter({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const options = Array.from(new Set(values)).sort();
  return (
    <label className="grid min-w-0 gap-2 text-sm font-semibold">
      {label}
      <select
        className="border-border bg-surface h-11 w-full rounded-lg border px-3 font-normal"
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        <option value="">All</option>
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
