'use client';

import { Button } from '@/shared/ui/Button';
import { FormNotice } from '@/shared/ui/FormNotice';
import { PasswordField } from '@/shared/ui/PasswordField';
import { TextField } from '@/shared/ui/TextField';

import { MIN_PASSWORD_LENGTH, useRegisterForm } from '../model/useRegisterForm';

import { UniversityEmailField } from './UniversityEmailField';

export function RegisterForm() {
  const { pending, notice, confirmationError, submit, clearFeedback } = useRegisterForm();

  return (
    <form method="post" onSubmit={submit} onChange={clearFeedback} className="mt-5 grid gap-3.5">
      <TextField
        label="Full name"
        name="name"
        autoComplete="name"
        placeholder="John Doe"
        required
        requiredMark
      />
      <UniversityEmailField requiredMark />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
        required
        requiredMark
      />
      <PasswordField
        label="Confirm password"
        name="confirm-password"
        autoComplete="new-password"
        error={confirmationError}
        required
        requiredMark
      />
      <p className="text-secondary text-sm">New accounts start as participants.</p>
      <Button pending={pending} type="submit">
        Create Account
      </Button>
      <FormNotice>{notice}</FormNotice>
    </form>
  );
}
