import { Suspense } from 'react';

import type { Metadata } from 'next';

import { ParticipantProfileForm } from '@/features/participant-profile';
import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export const metadata: Metadata = { title: 'My profile | HackMatch' };

export default function ParticipantProfilePage() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate>
        <ParticipantProfileForm />
      </WorkspaceGate>
    </Suspense>
  );
}
