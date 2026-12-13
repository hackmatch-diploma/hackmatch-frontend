import { Suspense } from 'react';

import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace';

export default function WorkspaceEntry() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate />
    </Suspense>
  );
}
