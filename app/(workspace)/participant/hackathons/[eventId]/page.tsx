import { Suspense } from 'react';

import type { Metadata } from 'next';

import { EventDetails } from '@/features/participant-events';
import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export const metadata: Metadata = { title: 'Event details | HackMatch' };

export default function EventDetailsPage() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate>
        <EventDetails />
      </WorkspaceGate>
    </Suspense>
  );
}
