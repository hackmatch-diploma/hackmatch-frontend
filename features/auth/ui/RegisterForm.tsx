'use client';

import { Button } from '@/shared/ui/Button';
import { FormNotice } from '@/shared/ui/FormNotice';
import { PasswordField } from '@/shared/ui/PasswordField';
import { RadioChips } from '@/shared/ui/RadioChips';
import { TextField } from '@/shared/ui/TextField';

import { MIN_PASSWORD_LENGTH, registrationRoles, useRegisterForm } from '../model/useRegisterForm';

import { UniversityEmailField } from './UniversityEmailField';

export function RegisterForm() {
  const { notice, confirmationError, submit, clearFeedback } = useRegisterForm();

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
      <RadioChips
        label="I'm joining as a"
        name="role"
        options={registrationRoles}
        defaultValue="participant"
      />
      <Button type="submit">Create Account</Button>
      <FormNotice>{notice}</FormNotice>
    </form>
  );
}
