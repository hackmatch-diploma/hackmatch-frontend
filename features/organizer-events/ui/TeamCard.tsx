import { TriangleAlert } from 'lucide-react';

import type { Registration } from '../model';

type TeamCardProps = {
  title: string;
  members: string[];
  roster: ReadonlyMap<string, Registration>;
  warnings: string[];
  missingSkills: string[];
  detail: string;
};

export function TeamCard({
  title,
  members,
  roster,
  warnings,
  missingSkills,
  detail,
}: TeamCardProps) {
  return (
    <article className="border-border bg-surface min-w-0 space-y-3 rounded-xl border p-5 wrap-anywhere">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-secondary text-sm">
        {detail} · {members.length} {members.length === 1 ? 'member' : 'members'}
      </p>
      <ul className="divide-border divide-y text-sm">
        {members.map((id, index) => {
          const person = roster.get(id);
          return (
            <li key={id + index} className="py-2">
              <p className="font-medium">{person?.fullName ?? id}</p>
              <p className="text-secondary text-xs">{person?.preferredRoles.join(', ')}</p>
            </li>
          );
        })}
      </ul>
      {missingSkills.length > 0 && (
        <p className="text-secondary text-sm">Missing target skills: {missingSkills.join(', ')}</p>
      )}
      {warnings.length > 0 && (
        <div className="border-error/25 bg-error/5 space-y-1 rounded-lg border p-3 text-sm">
          <p className="text-error flex items-center gap-2 font-semibold">
            <TriangleAlert size={16} aria-hidden="true" />
            Team warning
          </p>
          {warnings.map(message => (
            <p key={message}>{message}</p>
          ))}
        </div>
      )}
    </article>
  );
}
