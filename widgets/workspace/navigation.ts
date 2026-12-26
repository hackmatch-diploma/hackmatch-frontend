import type { Role } from '@/features/auth';

export const workspaceNavigation = {
  participant: {
    label: 'Participant',
    sections: [
      { label: 'Overview', path: '' },
      { label: 'Hackathons', path: '/hackathons' },
      { label: 'My team', path: '/team' },
      { label: 'My profile', path: '/profile' },
    ],
  },
  organizer: {
    label: 'Organizer',
    sections: [
      { label: 'Overview', path: '' },
      { label: 'Manage hackathons', path: '/hackathons' },
      { label: 'Registrations', path: '/registrations' },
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
