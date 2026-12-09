import { test, expect } from '../../fixtures/booking';
import { ENDPOINTS } from '../../api/endpoints';
import { readToken } from '../../api/token';
import { ENV } from '../../config/env';
import { BOOKING_USERS } from '../../testData/bookingData';

// `api` knows the base URL only. Endpoint, body and headers are given here.
//console.log(response.request().headers());

test.describe('Auth API', { tag: ['@api', '@auth'] }, () => {
  test('[Happy] Login with valid credentials returns a token', async ({ api }) => {
    const response = await api.post(ENDPOINTS.login, {
      data: { username: ENV.booking.adminUsername, password: ENV.booking.adminPassword },
      headers: { 'Content-Type': 'application/json' },
    });

    expect(response.status()).toBe(200);
    expect(readToken(response)).toBeTruthy();
  });

  test('[Negative] Login with a wrong password is rejected', async ({ api }) => {
    const response = await api.post(ENDPOINTS.login, {
      data: { username: ENV.booking.adminUsername, password: BOOKING_USERS.wrongPassword },
      headers: { 'Content-Type': 'application/json' },
    });

    expect(response.status()).toBe(403);
    expect(readToken(response)).toBeUndefined();
  });

test('[Reqres] List users on page 2 returns six users @api @reqres', async ({ api }) => {
  const response = await api.get('/api/users', { params: { page: 2 } });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.page).toBe(2);
  expect(body.per_page).toBe(6);
  expect(body.data).toHaveLength(6);
  expect(body.data[0]).toHaveProperty('email');
  expect(body.data[0].id).toBe(7);
});



test('[create] List users on page 2 returns six users @api @reqres1', async ({ api }) => {
  const response = await api.post('/api/users', 
    
    { data: { name: 'Gaffar',
      job: 'leader', } });

  expect(response.status()).toBe(201);
});





});
