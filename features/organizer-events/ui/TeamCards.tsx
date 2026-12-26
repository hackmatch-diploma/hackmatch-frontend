import type { Hackathon } from '@/shared/api';
import { Button } from '@/shared/ui';

import { type Proposal, type Registration, type Team, checkTeam } from '../model';

import { TeamCard } from './TeamCard';

type TeamCardsProps = {
  event: Hackathon;
  teams: Team[];
  registrations: Registration[];
  proposal?: Proposal;
  pending?: 'run' | 'apply';
  onApply: (id: string) => void;
};

export function TeamCards({
  event,
  teams,
  registrations,
  proposal,
  pending,
  onApply,
}: TeamCardsProps) {
  const roster = new Map(registrations.map(person => [person.userId, person]));
  const assigned = new Set(teams.flatMap(team => team.members.map(member => member.userId)));
  const suggestions =
    proposal?.result.teams.map(team => {
      const { violations, missingSkills } = checkTeam(event, team.members, roster);
      if (proposal.status === 'proposed' && team.members.some(id => assigned.has(id))) {
        violations.push('A member has already joined another team. Run matching again.');
      }
      return { ...team, violations, missingSkills };
    }) ?? [];

  return (
    <>
      {proposal && proposal.status !== 'discarded' && (
        <section className="space-y-4">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">
                {proposal.status === 'applied' ? 'Invitations sent' : 'Proposed teams'} (
                {suggestions.length})
              </h2>
              <p className="text-secondary text-sm">
                {proposal.strategy === 'weighted' ? 'Weighted' : 'Rule-based'} ·{' '}
                {new Date(proposal.createdAt).toLocaleString()}
              </p>
            </div>
            {proposal.status === 'proposed' && suggestions.length > 0 && (
              <Button
                disabled={!!pending || suggestions.some(team => team.violations.length > 0)}
                pending={pending === 'apply'}
                onClick={() => onApply(proposal.id)}
              >
                {pending === 'apply' ? 'Sending…' : 'Send team invitations'}
              </Button>
            )}
          </header>
          {proposal.result.warnings.map(message => (
            <p
              key={message}
              role="status"
              className="border-border bg-surface rounded-lg border p-3 text-sm"
            >
              {message}
            </p>
          ))}
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {suggestions.map((team, index) => (
              <TeamCard
                key={index}
                title={'Suggested team ' + (index + 1)}
                detail={Math.round(team.score * 100) + '% match score'}
                members={team.members}
                roster={roster}
                warnings={team.violations}
                missingSkills={team.missingSkills}
              />
            ))}
          </div>
          {!!proposal.result.unassigned.length && (
            <section className="space-y-2">
              <h3 className="font-semibold">
                Unassigned in this run ({proposal.result.unassigned.length})
              </h3>
              <ul className="divide-border border-border bg-surface divide-y rounded-xl border text-sm">
                {proposal.result.unassigned.map(({ userId, reason }) => (
                  <li className="grid gap-1 p-4 wrap-anywhere sm:grid-cols-[1fr_2fr]" key={userId}>
                    <span className="font-medium">{roster.get(userId)?.fullName ?? userId}</span>
                    <span className="text-secondary">{reason}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>
      )}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Current teams ({teams.length})</h2>
        {!teams.length && <p className="text-secondary text-sm">No teams have been created yet.</p>}
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {teams.map(team => {
            const ids = team.members.map(member => member.userId);
            const { violations, missingSkills } = checkTeam(event, ids, roster);
            return (
              <TeamCard
                key={team.id}
                title={team.name}
                members={ids}
                roster={roster}
                detail={team.status === 'ready' ? 'Ready' : 'Draft'}
                warnings={violations}
                missingSkills={missingSkills}
              />
            );
          })}
        </div>
      </section>
    </>
  );
}
