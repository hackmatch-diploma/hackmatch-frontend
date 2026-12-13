import { Suspense } from 'react';

import { WorkspaceGate, WorkspacePending } from '@/widgets/workspace/WorkspaceGate';

export default function WorkspaceSection() {
  return (
    <Suspense fallback={<WorkspacePending />}>
      <WorkspaceGate />
    </Suspense>
  );
}
