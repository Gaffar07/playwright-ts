import { test as base, type APIRequestContext } from '@playwright/test';
import { ENV } from '../config/env';

type ApiFixtures = {
  token: string;
  api: APIRequestContext;
};

const LOGIN_PATH = '/api/auth/login'; // confirm in DevTools > Network

export const test = base.extend<ApiFixtures>({
  // Runs before every test that uses `api` or `token`
  token: async ({ playwright }, use) => {
    const anon = await playwright.request.newContext({
      baseURL: ENV.booking.baseUrl,
    });

    const response = await anon.post("/login", {
      data: {
        username: ENV.booking.adminUsername,
        password: ENV.booking.adminPassword,
      },
    });

    if (response.status() !== 200) {
      await anon.dispose();
      throw new Error(`Token login failed with status ${response.status()}`);
    }

    // 1) token in the JSON body? 2) otherwise token in the Set-Cookie header
    let token: string | undefined;
    try {
      const body = await response.json();
      token = body?.token;
    } catch {
      // body is not JSON, fall through to the cookie
    }
    if (!token) {
      const setCookie = response.headers()['set-cookie'] ?? '';
      token = /token=([^;]+)/.exec(setCookie)?.[1];
    }

    await anon.dispose();

    if (!token) {
      throw new Error('Login succeeded but no token found in body or Set-Cookie');
    }
    await use(token);
  },

  // The client the tests use, with the token already attached
  api: async ({ playwright, token }, use) => {
    const ctx = await playwright.request.newContext({
      baseURL: ENV.booking.baseUrl,
      extraHTTPHeaders: {
        Cookie: `token=${token}`,
        Authorization: `Bearer ${token}`,
      },
    });
    await use(ctx);
    await ctx.dispose();
  },
});

export { expect } from '@playwright/test';