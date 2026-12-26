import type { Hackathon } from '@/shared/api';

import type { Registration } from './types';

function findMissingRoles(people: Registration[], roles: string[]) {
  const assignments = new Map<string, string>();

  function assign(role: string, visited: Set<string>): boolean {
    for (const person of people) {
      if (visited.has(person.userId) || !person.preferredRoles.includes(role)) continue;
      visited.add(person.userId);
      const previous = assignments.get(person.userId);
      if (!previous || assign(previous, visited)) {
        assignments.set(person.userId, role);
        return true;
      }
    }
    return false;
  }

  return roles.filter(role => !assign(role, new Set()));
}

export function checkTeam(
  event: Hackathon,
  ids: string[],
  roster: ReadonlyMap<string, Registration>,
) {
  const violations: string[] = [];
  const members = ids.map(id => roster.get(id)).filter(person => person !== undefined);
  const { minTeamSize, maxTeamSize, requiredRoles, requiredSkills, requireAvailability } = event;

  if (ids.length < minTeamSize)
    violations.push(
      `Needs ${minTeamSize - ids.length} more to reach the minimum of ${minTeamSize}.`,
    );
  if (ids.length > maxTeamSize) violations.push(`Exceeds the maximum of ${maxTeamSize} members.`);
  if (new Set(ids).size !== ids.length) violations.push('A participant appears more than once.');
  if (members.length !== ids.length) {
    violations.push('Some members are missing from the registration list. Refresh the results.');
    return { violations, missingSkills: [] };
  }

  if (members.some(person => person.status !== 'registered')) {
    violations.push('A member is no longer registered for this event.');
  }
  const missingRoles = findMissingRoles(members, requiredRoles);
  if (missingRoles.length)
    violations.push(
      'Required roles need distinct members. Still needed: ' + missingRoles.join(', ') + '.',
    );
  if (
    requireAvailability &&
    members.length &&
    !members[0].availability.some(slot =>
      members.every(person => person.availability.includes(slot)),
    )
  ) {
    violations.push('Team members have no time slot in common.');
  }

  const skills = new Set(members.flatMap(person => person.skills));
  return { violations, missingSkills: requiredSkills.filter(skill => !skills.has(skill)) };
}
