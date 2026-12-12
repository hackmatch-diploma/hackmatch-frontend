'use client';

import { useId, useState } from 'react';

import { TextField } from './TextField';

type PasswordFieldProps = Omit<React.ComponentProps<typeof TextField>, 'type' | 'action'>;

export function PasswordField({ id, label, ...props }: PasswordFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      id={inputId}
      label={label}
      type={visible ? 'text' : 'password'}
      action={
        <button
          type="button"
          aria-controls={inputId}
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          onClick={() => setVisible(current => !current)}
          className="text-primary focus-visible:outline-primary hover:bg-background rounded-md px-3 text-sm focus-visible:outline-2"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      }
    />
  );
}
