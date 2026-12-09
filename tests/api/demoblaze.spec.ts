import { test, expect } from '../../fixtures/api';
import { ENDPOINTS } from '../../api/endpoints';
import { readToken } from '../../api/token';
import { ENV } from '../../config/env';
import { BOOKING_USERS } from '../../testData/bookingData';


test('[create] List users on page 2 returns six users @api @demo', async ({ api }) => {
  const response = await api.post('/bycat', 
    
    { data: { cat: 'phone'} });

  expect(response.status()).toBe(200);
});