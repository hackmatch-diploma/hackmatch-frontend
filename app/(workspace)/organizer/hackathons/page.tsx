import { Suspense } from 'react';

import type { Metadata } from 'next';

import { OrganizerEvents } from '@/features/organizer-events';
import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export const metadata: Metadata = { title: 'Manage hackathons | HackMatch' };

export default function OrganizerEventPage() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate>
        <div className="mx-auto w-full max-w-7xl p-4 sm:p-8">
          <OrganizerEvents />
        </div>
      </WorkspaceGate>
    </Suspense>
  );
}
