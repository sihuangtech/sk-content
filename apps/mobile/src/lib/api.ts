import * as SecureStore from 'expo-secure-store';

const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4100/api';
const tokenKey = 'sk_access_token';

export async function saveAccessToken(token: string) {
  await SecureStore.setItemAsync(tokenKey, token);
}

export async function clearAccessToken() {
  await SecureStore.deleteItemAsync(tokenKey);
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await SecureStore.getItemAsync(tokenKey);
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
  if (!response.ok) throw new Error(`请求失败：${response.status}`);
  return response.json() as Promise<T>;
}

