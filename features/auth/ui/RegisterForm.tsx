'use client';

import { Button } from '@/shared/ui/Button';
import { FormNotice } from '@/shared/ui/FormNotice';
import { PasswordField } from '@/shared/ui/PasswordField';
import { TextField } from '@/shared/ui/TextField';

import { useRegisterForm } from '../model/useRegisterForm';
import { MIN_PASSWORD_LENGTH } from '../model/validation';

import { UniversityEmailField } from './UniversityEmailField';

export function RegisterForm() {
  const { pending, notice, submit, errors, onChange } = useRegisterForm();

  return (
    <form
      method="post"
      onSubmit={submit}
      noValidate
      onChange={onChange}
      className="mt-5 grid gap-3.5"
    >
      <TextField
        label="Full name"
        name="fullName"
        error={errors.fullName}
        autoComplete="name"
        placeholder="John Doe"
        required
        requiredMark
      />
      <UniversityEmailField error={errors.email} requiredMark />
      <PasswordField
        label="Password"
        name="password"
        error={errors.password}
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
        required
        requiredMark
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        autoComplete="new-password"
        error={errors.confirmPassword}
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
