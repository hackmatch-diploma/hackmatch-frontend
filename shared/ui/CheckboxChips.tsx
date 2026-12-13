import { Check } from 'lucide-react';

export function CheckboxChips({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: ReadonlyMap<string, string>;
  selected: readonly string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {Array.from(options, ([value, text]) => (
          <label key={value}>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={selected.includes(value)}
              onChange={() => onToggle(value)}
            />
            <span className="peer-checked:text-primary peer-checked:border-primary peer-checked:bg-primary/5 peer-focus-visible:outline-primary border-border text-secondary inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-lg border px-3 py-1 text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 [&>svg]:hidden peer-checked:[&>svg]:block">
              <Check size={14} aria-hidden="true" />
              <span className="wrap-anywhere">{text}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
