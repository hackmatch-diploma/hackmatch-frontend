'use client';

import { Button } from '@/shared/ui/Button';
import { Checkbox } from '@/shared/ui/Checkbox';
import { FormNotice } from '@/shared/ui/FormNotice';
import { PasswordField } from '@/shared/ui/PasswordField';

import { useLoginForm } from '../model/useLoginForm';

import { UniversityEmailField } from './UniversityEmailField';

export function LoginForm() {
  const { pending, notice, submit, errors, onChange, requestReset } = useLoginForm();

  return (
    <form
      method="post"
      onSubmit={submit}
      noValidate
      onChange={onChange}
      className="mt-5 grid gap-4"
    >
      <UniversityEmailField error={errors.email} />
      <PasswordField
        label="Password"
        name="password"
        error={errors.password}
        autoComplete="current-password"
        required
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Checkbox name="remember">Remember me</Checkbox>
        <button
          type="button"
          onClick={requestReset}
          className="text-primary text-sm hover:underline"
        >
          Forgot password?
        </button>
      </div>
      <Button pending={pending} type="submit">
        Log In
      </Button>
      <FormNotice>{notice}</FormNotice>
    </form>
  );
}
