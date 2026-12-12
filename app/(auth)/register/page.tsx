import type { Metadata } from 'next';
import Link from 'next/link';

import { AuthCard } from '@/features/auth/ui/AuthCard';
import { RegisterForm } from '@/features/auth/ui/RegisterForm';

export const metadata: Metadata = {
  title: 'Create an account | HackMatch',
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Start with your people."
      description="Create your HackMatch account. Event registration is a separate step after signup."
    >
      <RegisterForm />
      <p className="text-secondary mt-3.5 text-xs">
        Already have an account?{' '}
        <Link href="/login" className="hover:text-primary hover:underline">
          Log In
        </Link>
      </p>
    </AuthCard>
  );
}
