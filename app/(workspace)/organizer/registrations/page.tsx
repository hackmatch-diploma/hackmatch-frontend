import { Suspense } from 'react';

import type { Metadata } from 'next';

import { EventDashboard } from '@/features/organizer-events';
import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export const metadata: Metadata = { title: 'Registrations | HackMatch' };

export default function RegistrationsPage() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate>
        <div className="mx-auto w-full max-w-7xl p-4 sm:p-8">
          <EventDashboard view="registrations" />
        </div>
      </WorkspaceGate>
    </Suspense>
  );
}
