'use client';

import { type ReactNode, useEffect } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { logout } from '@/features/auth/api';
import { roleHome } from '@/features/auth/model/roles';
import { useSession } from '@/features/auth/model/useSession';
import { Button } from '@/shared/ui/Button';

import { WorkspaceShell } from './WorkspaceShell';

export function WorkspaceGate({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, retry } = useSession();
  let redirectTo: string | undefined;

  if (session.status === 'signed-out') {
    redirectTo = '/login';
  } else if (session.status === 'ready' && pathname.split('/')[1] !== session.user.role) {
    redirectTo = roleHome(session.user.role);
  }

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  if (session.status === 'ready' && !redirectTo) {
    return (
      <WorkspaceShell key={pathname} user={session.user} pathname={pathname}>
        {children}
      </WorkspaceShell>
    );
  }

  if (session.status === 'error') {
    return (
      <main className="m-auto space-y-4 p-6">
        <p role="alert">{session.message}</p>
        <div className="flex gap-2">
          <Button onClick={retry}>Try again</Button>
          <Button variant="secondary" onClick={logout}>
            Log out
          </Button>
        </div>
      </main>
    );
  }

  return <WorkspacePending redirecting={Boolean(redirectTo)} />;
}

export function WorkspacePending({ redirecting = false }: { redirecting?: boolean }) {
  return (
    <div className="bg-background min-h-dvh font-sans">
      <header className="border-border bg-surface flex min-h-16 items-center border-b px-4 sm:px-6">
        <span className="text-lg font-bold tracking-tight">HackMatch</span>
      </header>
      <main className="p-6">
        <p role="status">{redirecting ? 'Opening workspace…' : 'Loading workspace…'}</p>
      </main>
    </div>
  );
}
