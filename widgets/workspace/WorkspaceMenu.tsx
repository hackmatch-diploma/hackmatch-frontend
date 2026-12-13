import Link from 'next/link';

import { type User, roleHome } from '@/features/auth';
import { cn } from '@/shared/lib';

import { workspaceNavigation } from './navigation';

export function WorkspaceMenu({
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
