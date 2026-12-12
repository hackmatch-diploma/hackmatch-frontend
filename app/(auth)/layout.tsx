import Link from 'next/link';

export default function AuthLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="bg-background grid min-h-dvh grid-rows-[4rem_1fr_4rem] font-sans">
      <header className="border-border bg-surface flex min-h-16 items-center justify-between gap-4 border-b px-5 sm:px-7">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl"
        >
          <span
            aria-hidden="true"
            className="bg-primary grid size-9 place-items-center rounded-lg text-sm font-bold text-white"
          >
            H
          </span>
          HackMatch
        </Link>
        <p className="text-secondary text-right text-xs">Astana IT University</p>
      </header>
      <main className="grid place-items-center px-3 py-6 sm:px-8">{children}</main>
    </div>
  );
}
