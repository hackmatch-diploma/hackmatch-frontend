import { TextField } from '@/shared/ui/TextField';

export function UniversityEmailField({
  requiredMark,
  error,
}: {
  requiredMark?: boolean;
  error?: string;
}) {
  return (
    <TextField
      label="University email"
      name="email"
      type="email"
      autoComplete="email"
      placeholder="260101@astanait.edu.kz"
      required
      requiredMark={requiredMark}
      error={error}
    />
  );
}
