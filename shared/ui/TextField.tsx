import { type ComponentProps, type ReactNode, useId } from 'react';

import { cn } from '@/shared/lib/cn';

type TextFieldProps = ComponentProps<'input'> & {
  label: string;
  requiredMark?: boolean;
  hint?: string;
  error?: string;
  action?: ReactNode;
};

export function TextField({
  label,
  requiredMark,
  hint,
  error,
  action,
  id,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = hint || error ? `${inputId}-description` : undefined;

  return (
    <div className="grid gap-2">
      <label htmlFor={inputId} className="text-sm font-semibold">
        {label}
        {requiredMark && ' *'}
      </label>
      <div className="relative">
        <input
          {...props}
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={descriptionId}
          className={cn(
            'placeholder:text-secondary bg-surface h-11 w-full rounded-lg border px-3 text-base focus:outline-2 focus:-outline-offset-1 sm:text-sm',
            error
              ? 'border-error focus:outline-error'
              : 'border-border focus:border-primary focus:outline-primary',
            action && 'pr-18',
            className,
          )}
        />
        {action && <div className="absolute inset-y-1 right-1 flex items-stretch">{action}</div>}
      </div>
      {descriptionId && (
        <p
          id={descriptionId}
          role={error ? 'alert' : undefined}
          className={cn('text-xs', error ? 'text-error' : 'text-secondary')}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
