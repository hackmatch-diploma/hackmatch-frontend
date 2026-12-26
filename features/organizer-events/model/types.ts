export type Registration = {
  userId: string;
  fullName: string;
  skills: string[];
  preferredRoles: string[];
  availability: string[];
  interests: string[];
  matchingOptIn: boolean;
  status: string;
};

export type Strategy = 'weighted' | 'rule-based';

export type Team = {
  id: string;
  name: string;
  status: 'draft' | 'ready';
  members: { userId: string; fullName: string }[];
};

export type Proposal = {
  id: string;
  status: 'proposed' | 'applied' | 'discarded';
  strategy: Strategy;
  createdAt: string;
  result: {
    teams: { members: string[]; score: number }[];
    warnings: string[];
    unassigned: { userId: string; reason: string }[];
  };
};
