import { type Hackathon, api, eventEndpoint } from '@/shared/api';

import type { Proposal, Registration, Strategy, Team } from './model/types';

export async function getRegistrations(eventId: string, signal: AbortSignal) {
  return (await api.get<Registration[]>(eventEndpoint(eventId) + '/registrations', { signal }))
    .data;
}

export async function getTeamResults(eventId: string, signal: AbortSignal) {
  const base = eventEndpoint(eventId);
  const [registrations, teams, proposals] = await Promise.all([
    getRegistrations(eventId, signal),
    api.get<Team[]>(base + '/teams', { signal }),
    api.get<Proposal[]>(base + '/proposals', { signal }),
  ]);
  return { registrations, teams: teams.data, latest: proposals.data.at(-1) };
}

export async function runMatching(event: Hackathon, strategy: Strategy) {
  const { minTeamSize, maxTeamSize } = event;
  await api.post(eventEndpoint(event.id) + '/matching', { minTeamSize, maxTeamSize, strategy });
}

export async function applyProposal(eventId: string, proposalId: string) {
  await api.post(
    eventEndpoint(eventId) + '/proposals/' + encodeURIComponent(proposalId) + '/apply',
  );
}
