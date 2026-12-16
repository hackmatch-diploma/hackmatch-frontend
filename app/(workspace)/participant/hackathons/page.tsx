import { Suspense } from 'react';

import type { Metadata } from 'next';

import { EventList } from '@/features/participant-events';
import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export const metadata: Metadata = { title: 'Events | HackMatch' };

export default function EventsPage() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate>
        <EventList />
      </WorkspaceGate>
    </Suspense>
  );
}
