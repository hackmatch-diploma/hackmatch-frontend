import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';

import type { EventStatus } from '../model';

export function EventBadge({ status }: { status: EventStatus }) {
  return (
    <span
      className={cn(
        'w-fit rounded-full px-2.5 py-1 text-xs font-semibold',
        status === 'Open' ? 'bg-primary/10 text-primary' : 'bg-background text-secondary',
      )}
    >
      {status}
    </span>
  );
}

export function EventLoadError({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div className="space-y-3">
      <p role="alert" className="text-error text-sm">
        {message}
      </p>
      <Button variant="secondary" onClick={retry}>
        Try again
      </Button>
    </div>
  );
}
