import { Check } from 'lucide-react';

export function RadioChips({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  options: readonly { label: string; value: string }[];
  defaultValue: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <label key={option.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              className="peer sr-only"
            />
            <span className="border-border text-secondary peer-checked:border-primary peer-focus-visible:outline-primary peer-checked:text-primary inline-flex min-h-8 items-center gap-1.5 rounded-lg border px-3 text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 [&>svg]:hidden peer-checked:[&>svg]:block">
              <Check aria-hidden="true" className="size-3.5" />
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
