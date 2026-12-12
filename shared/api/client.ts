import axios from 'axios';

const key = 'hackmatch.token';

export function getToken() {
  return sessionStorage.getItem(key) ?? localStorage.getItem(key);
}

export function saveToken(token: string, remember: boolean) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(key, token);
}

export function clearToken() {
  sessionStorage.removeItem(key);
  localStorage.removeItem(key);
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:4000/api',
  timeout: 15000,
  allowAbsoluteUrls: false,
});

api.interceptors.request.use(config => {
  if (
    typeof window !== 'undefined' &&
    !['/auth/login', '/auth/register'].includes(config.url ?? '')
  ) {
    const token = getToken();
    if (token) config.headers.set('Authorization', 'Bearer ' + token);
  }
  return config;
});

api.interceptors.response.use(undefined, (error: unknown) => {
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 401 &&
    typeof window !== 'undefined'
  ) {
    const token = getToken();
    if (token && error.config?.headers.get('Authorization') === 'Bearer ' + token) {
      clearToken();
      window.location.replace('/login');
    }
  }
  return Promise.reject(error);
});

export function apiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'Could not reach the server. Please try again.';
    const message = error.response.data?.error?.message;
    if (typeof message === 'string') return message;
  }
  return 'Something went wrong. Please try again.';
}
