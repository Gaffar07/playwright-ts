import { test, expect } from '../../fixtures/booking';
import { ENV } from '../../config/env';
import { BOOKING_USERS } from '../../testData/bookingData';

test.describe('Auth API', { tag: ['@api', '@auth'] }, () => {
  test('[Happy] Login with valid credentials returns a token cookie', async ({ anonymousApi }) => {
    const response = await anonymousApi.login(ENV.booking.adminUsername, ENV.booking.adminPassword);

    expect(response.status()).toBe(200);
    expect(await anonymousApi.token()).toBeTruthy();
  });

  test('[Negative] Login with a wrong password is rejected', async ({ anonymousApi }) => {
    const response = await anonymousApi.login(ENV.booking.adminUsername, BOOKING_USERS.wrongPassword);

    expect(response.status()).toBe(403);
    expect(await anonymousApi.token()).toBeUndefined();
  });
});
