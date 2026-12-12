'use client';

import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { type Role, type User, currentUser, logout } from '@/features/auth/api';
import { apiErrorMessage, getToken } from '@/shared/api/client';
import { Button } from '@/shared/ui/Button';

const headings: Record<Role, string> = {
  participant: 'Participant',
  organizer: 'Organizer',
  judge: 'Judge',
};

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!getToken()) {
      router.replace('/login');
      return;
    }
    const controller = new AbortController();
    currentUser(controller.signal)
      .then(setUser)
      .catch(error => {
        if (!controller.signal.aborted) setError(apiErrorMessage(error));
      });
    return () => controller.abort();
  }, [router]);

  return (
    <main className="m-auto grid gap-4 p-6">
      {user ? (
        <>
          <h1 className="text-2xl font-semibold">Welcome, {user.fullName}</h1>
          <p>{headings[user.role]}</p>
        </>
      ) : (
        <p role="status">{error || 'Loading account...'}</p>
      )}
      {(user || error) && <Button onClick={logout}>Log out</Button>}
    </main>
  );
}
