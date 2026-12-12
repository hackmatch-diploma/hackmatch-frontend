import type { ComponentProps, ReactNode } from 'react';

import { LoaderCircle } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib/cn';

const base =
  'inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
const variants = {
  primary: 'border-transparent bg-primary text-white enabled:hover:bg-primary/90',
  secondary: 'border-border bg-surface text-foreground enabled:hover:border-primary',
};

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof variants;
  pending?: boolean;
};

export function Button({
  variant = 'primary',
  pending = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={cn(
        base,
        variants[variant],
        !pending && 'disabled:border-border disabled:bg-background disabled:text-secondary',
        className,
      )}
    >
      {pending && (
        <LoaderCircle
          aria-hidden="true"
          className="mr-2 size-3.5 animate-spin motion-reduce:animate-none"
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
}: {
  href: ComponentProps<typeof Link>['href'];
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cn(base, variants.secondary, 'hover:border-primary w-full')}>
      {children}
    </Link>
  );
}
