import type { ReactNode } from 'react';

export function AuthCard({
  title,
  description,
  badge,
  children,
}: {
  title: string;
  description: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby="auth-heading"
      className="border-border bg-surface w-full max-w-120 rounded-xl border p-6 sm:p-8"
    >
      {badge && (
        <p className="bg-background text-primary mb-3 w-fit rounded-full px-2 py-0.5 text-xs font-semibold">
          {badge}
        </p>
      )}
      <h1 id="auth-heading" className="text-3xl font-bold tracking-tight">
        {title}
      </h1>
      <p className="text-secondary mt-2 text-sm">{description}</p>
      {children}
    </section>
  );
}
