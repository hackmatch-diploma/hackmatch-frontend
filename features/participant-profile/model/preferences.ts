import type { PreferenceField } from './types';

type PreferenceGroup = {
  field: PreferenceField;
  label: string;
  options: readonly string[];
};

export const skillsGroup = {
  field: 'skills',
  label: 'Skills',
  options: ['React', 'Python', 'UI/UX', 'Node.js', 'Figma'],
} satisfies PreferenceGroup;

export const additionalPreferenceGroups = [
  {
    field: 'preferredRoles',
    label: 'Preferred roles',
    options: ['Frontend', 'Backend', 'Designer', 'Data', 'PM'],
  },
  { field: 'interests', label: 'Interests', options: ['AI', 'Web', 'Sustainability'] },
] satisfies PreferenceGroup[];

export const preferenceGroups = [skillsGroup, ...additionalPreferenceGroups];

const matchingValues: Partial<Record<string, string>> = { 'Node.js': 'node', Designer: 'design' };

export function preferenceOptions(labels: readonly string[], saved: readonly string[]) {
  const options = new Map(
    labels.map(label => [matchingValues[label] ?? label.toLowerCase(), label]),
  );

  for (const value of saved) {
    if (!options.has(value)) options.set(value, value);
  }

  return options;
}
