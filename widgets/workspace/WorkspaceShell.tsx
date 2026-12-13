import type { ReactNode } from 'react';
import { useState } from 'react';

import { LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';

import { logout } from '@/features/auth/api';
import { type User, roleHome } from '@/features/auth/model/roles';
import { cn } from '@/shared/lib/cn';

import { workspaceNavigation } from './navigation';

function WorkspaceMenu({
  user,
  pathname,
  onNavigate,
}: {
  user: User;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav
      aria-label={workspaceNavigation[user.role].label + ' workspace'}
      className="grid gap-1 p-3"
    >
      {workspaceNavigation[user.role].sections.map(section => {
        const href = roleHome(user.role) + section.path;
        const active =
          pathname === href || (section.path !== '' && pathname.startsWith(href + '/'));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            onClick={onNavigate}
            className={cn(
              'hover:bg-background rounded-md px-3 py-2 text-sm',
              active ? 'bg-background text-primary font-semibold' : 'text-foreground',
            )}
          >
            {section.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function WorkspaceShell({
  user,
  pathname,
  children,
}: {
  user: User;
  pathname: string;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-background min-h-dvh font-sans">
      <header className="border-border bg-surface flex min-h-16 items-center gap-3 border-b px-4 sm:px-6">
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-workspace-menu"
          onClick={() => setMenuOpen(open => !open)}
          className="hover:bg-background grid size-10 shrink-0 place-items-center rounded-md md:hidden"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <Link
          href={roleHome(user.role)}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 text-lg font-bold tracking-tight"
        >
          HackMatch
        </Link>
        <div className="ml-auto min-w-0 text-right text-sm">
          <p className="truncate font-medium">{user.fullName}</p>
          <p className="text-secondary text-xs">{workspaceNavigation[user.role].label}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          aria-label="Log out"
          className="hover:bg-background flex min-h-10 shrink-0 items-center gap-2 rounded-md px-2 text-sm"
        >
          <LogOut size={18} aria-hidden="true" />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </header>

      <div
        id="mobile-workspace-menu"
        hidden={!menuOpen}
        className="border-border bg-surface border-b md:hidden"
      >
        <WorkspaceMenu user={user} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
      </div>
      <div className="md:grid md:min-h-[calc(100dvh-4rem)] md:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="border-border bg-surface hidden border-r md:block">
          <WorkspaceMenu user={user} pathname={pathname} />
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
