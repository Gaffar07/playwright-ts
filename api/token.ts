import type { APIRequestContext, APIResponse } from '@playwright/test';
import { ENDPOINTS } from './endpoints';

/** The app sends the token in a `token` cookie and expects it back the same way. */
export const TOKEN_COOKIE = 'token';

/** Header that authenticates a request with the given token - pass it as `headers` in the test. */
export function authHeaders(token: string): Record<string, string> {
  return { Cookie: `${TOKEN_COOKIE}=${token}` };
}

/** Reads the token out of a login response; undefined when the login was refused. */
export function readToken(loginResponse: APIResponse): string | undefined {
  return loginResponse
    .headersArray()
    .filter((h) => h.name.toLowerCase() === 'set-cookie')
    .map((h) => h.value.match(new RegExp(`^${TOKEN_COOKIE}=([^;]+)`))?.[1])
    .find(Boolean);
}

/** Calls the login API and returns the token. Fails when no token comes back. */
export async function getToken(api: APIRequestContext, username: string, password: string): Promise<string> {
  const response = await api.post(ENDPOINTS.login, { data: { username, password } });
  const token = readToken(response);
  if (!response.ok() || !token) {
    throw new Error(
      `getToken failed: POST ${response.url()} answered ${response.status()} ${(await response.text()).slice(0, 200)}`,
    );
  }
  return token;
}
