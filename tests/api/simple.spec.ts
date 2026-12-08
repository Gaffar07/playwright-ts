import { test, expect } from '@playwright/test';

const BASE = 'https://automationexercise.com';

test('login with CSRF token', async ({ playwright }) => {
  const api = await playwright.request.newContext({ baseURL: BASE });

  // 1. Load the login page (also sets the csrftoken cookie in this client)
  const page = await api.get('/login');
  const html = await page.text();

  // 2. Extract the token from the hidden input
  const token = html.match(/name=['"]csrfmiddlewaretoken['"] value=['"]([^'"]+)['"]/)?.[1];
  expect(token).toBeTruthy();

  // 3. Send the login form with the token
  const response = await api.post('/login', {
    form: {
      csrfmiddlewaretoken: token!,
      email: process.env.SITE_EMAIL!,
      password: process.env.SITE_PASSWORD!,
    },
    headers: { Referer: `${BASE}/login` },   // Django checks this on HTTPS
  });

  console.log('STATUS:', response.status());
  await api.dispose();
});