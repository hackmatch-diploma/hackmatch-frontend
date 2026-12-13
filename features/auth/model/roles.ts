export const roles = ['participant', 'organizer', 'judge'] as const;

export type Role = (typeof roles)[number];
export type User = { id: string; email: string; fullName: string; role: Role };

export function isRole(value: string): value is Role {
  return roles.some(role => role === value);
}

export function roleHome(role: Role) {
  return `/${role}`;
}
