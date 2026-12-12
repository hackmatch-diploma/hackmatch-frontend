import { api, clearToken, saveToken } from '@/shared/api/client';

export type Role = 'participant' | 'organizer' | 'judge';
export type User = { id: string; email: string; fullName: string; role: Role };
type Credentials = { email: string; password: string };
type Session = { user: User; token: string };

export function hasRole(user: User | null, ...allowed: Role[]) {
  return user !== null && allowed.includes(user.role);
}

export async function login(credentials: Credentials, remember = false) {
  const { data } = await api.post<Session>('/auth/login', credentials);
  saveToken(data.token, remember);
  return data.user;
}

export async function register(account: Credentials & { fullName: string }) {
  const { email, password, fullName } = account;
  const { data } = await api.post<Session>('/auth/register', { email, password, fullName });
  saveToken(data.token, false);
  return data.user;
}

export async function currentUser(signal?: AbortSignal) {
  return (await api.get<User>('/auth/me', { signal })).data;
}

export function logout() {
  clearToken();
  window.location.replace('/login');
}
