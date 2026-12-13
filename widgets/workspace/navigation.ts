import type { Role } from '@/features/auth/model/roles';

export const workspaceNavigation = {
  participant: {
    label: 'Participant',
    sections: [
      { label: 'Overview', path: '' },
      { label: 'Hackathons', path: '/hackathons' },
      { label: 'My team', path: '/team' },
    ],
  },
  organizer: {
    label: 'Organizer',
    sections: [
      { label: 'Overview', path: '' },
      { label: 'Manage hackathons', path: '/hackathons' },
      { label: 'Teams', path: '/teams' },
    ],
  },
  judge: {
    label: 'Judge',
    sections: [
      { label: 'Overview', path: '' },
      { label: 'Assigned hackathons', path: '/hackathons' },
      { label: 'Submissions', path: '/submissions' },
    ],
  },
} satisfies Record<Role, { label: string; sections: { label: string; path: string }[] }>;
