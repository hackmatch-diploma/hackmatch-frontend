import { Button } from '@/shared/ui';

export function LoadError({ message, retry }: { message: string; retry: () => void }) {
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
