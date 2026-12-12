import type { ComponentProps } from 'react';

export function Checkbox({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label className="text-secondary flex items-center gap-2 text-sm">
      <input
        {...props}
        type="checkbox"
        className="accent-primary focus-visible:outline-primary size-3.5 focus-visible:outline-2 focus-visible:outline-offset-2"
      />
      {children}
    </label>
  );
}
