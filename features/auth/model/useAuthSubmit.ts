'use client';

import { type ChangeEvent, type SubmitEvent, useState } from 'react';

import { useRouter } from 'next/navigation';
import type { z } from 'zod';

import { apiErrorMessage } from '@/shared/api';

import { type User, roleHome } from './roles';

type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function useAuthSubmit<T extends object>(
  schema: z.ZodType<T>,
  request: (values: T) => Promise<User>,
) {
  const router = useRouter();
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors<T>>({});

  function validate(form: HTMLFormElement, focusFirst = false) {
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    const next: FieldErrors<T> = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof T;
        next[field] ??= issue.message;
      }
      if (focusFirst) {
        const first = form.elements.namedItem(Object.keys(next)[0]);
        if (first instanceof HTMLInputElement) first.focus();
      }
    }
    setErrors(next);
    return result;
  }

  function onChange(event: ChangeEvent<HTMLFormElement>) {
    setNotice('');
    if (Object.keys(errors).length) validate(event.currentTarget);
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setNotice('');
    const result = validate(event.currentTarget, true);
    if (!result.success) return;
    setPending(true);
    try {
      const user = await request(result.data);
      router.replace(roleHome(user.role));
    } catch (error) {
      setNotice(apiErrorMessage(error));
      setPending(false);
    }
  }
  return { submit, onChange, errors, notice, setNotice, pending };
}
