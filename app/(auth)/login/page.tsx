import type { Metadata } from 'next';

import { AuthCard } from '@/features/auth/ui/AuthCard';
import { LoginForm } from '@/features/auth/ui/LoginForm';
import { ButtonLink } from '@/shared/ui/Button';

export const metadata: Metadata = {
  title: 'Log in | HackMatch',
};

export default function LoginPage() {
  return (
    <AuthCard
      badge="UNIVERSITY WORKSPACE"
      title="Welcome back."
      description="Log in to find your people and build something that matters."
    >
      <LoginForm />
      <div className="border-border mt-5 border-t pt-5">
        <p className="text-secondary mb-5 text-sm">New to HackMatch?</p>
        <ButtonLink href="/register">Sign Up</ButtonLink>
        <p className="text-secondary mt-5 text-xs leading-relaxed">
          Participants, organizers and judges use the same login. Your assigned role determines the
          workspace shown.
        </p>
      </div>
    </AuthCard>
  );
}
