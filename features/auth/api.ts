import { api, clearToken, saveToken } from '@/shared/api/client';

import { type User, isRole } from './model/roles';

type Credentials = { email: string; password: string };
type Session = { user: User; token: string };

export async function login(credentials: Credentials, remember = false) {
  const { data } = await api.post<Session>('/auth/login', credentials);
  if (!isRole(data.user.role)) throw new Error('Unrecognized workspace role');
  saveToken(data.token, remember);
  return data.user;
}

export async function register(account: Credentials & { fullName: string }) {
  const { email, password, fullName } = account;
  const { data } = await api.post<Session>('/auth/register', { email, password, fullName });
  if (!isRole(data.user.role)) throw new Error('Unrecognized workspace role');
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
