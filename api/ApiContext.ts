import { request, type APIRequestContext } from '@playwright/test';
import { ENV } from '../config/env';

/**
 * Where every API test gets its request context from.
 *
 * The context is bound to the base URL and to NOTHING else - no token, no
 * headers, no body defaults. The test supplies those itself:
 *
 *   await api.get('/api/room');
 *   await api.post('/api/room', { data: body, headers: { Cookie: `token=${token}` } });
 *
 * What comes back is Playwright's own APIRequestContext, so get / post / put /
 * patch / delete and their options (data, form, params, headers) are the standard ones.
 */
export class ApiContext {
  /** New context for `baseURL` (default: BOOKING_BASE_URL of the current ENV). Dispose it when done. */
  static create(baseURL: string = ENV.booking.baseUrl): Promise<APIRequestContext> {
    return request.newContext({ baseURL });
  }
}
