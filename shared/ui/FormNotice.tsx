export function FormNotice({ children }: { children: string }) {
  return (
    <div
      role="status"
      className={
        children
          ? 'border-border bg-background text-foreground rounded-lg border px-4 py-3 text-sm'
          : 'sr-only'
      }
    >
      {children}
    </div>
  );
}
