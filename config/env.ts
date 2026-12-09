import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

/**
 * Environment loader.
 *
 * Select the environment (qa | stg | dev), in this order of priority:
 *   1. the ENV variable (npm run test:stg, $env:ENV='stg', ENV=stg ...)
 *   2. the name written in env/current
 *   3. qa
 * Only env/.env.<ENV> is read — the root .env is NOT loaded — and its values
 * override anything already set in the shell, so tests always see the
 * properties of the selected environment.
 */
export const SUPPORTED_ENVS = ['qa', 'stg', 'dev'] as const;
export type EnvName = (typeof SUPPORTED_ENVS)[number];

const currentFile = path.resolve(__dirname, '..', 'env', 'current');
const fromFile = fs.existsSync(currentFile)
  ? fs.readFileSync(currentFile, 'utf8').trim()
  : '';

const selected = (process.env.ENV || fromFile || 'qa').trim().toLowerCase();

if (!SUPPORTED_ENVS.includes(selected as EnvName)) {
  throw new Error(
    `Unknown ENV "${selected}". Use one of: ${SUPPORTED_ENVS.join(', ')}`,
  );
}

const envFile = path.resolve(__dirname, '..', 'env', `.env.${selected}`);
if (!fs.existsSync(envFile)) {
  throw new Error(`Environment file not found: ${envFile}`);
}

dotenv.config({ path: envFile, override: true, quiet: true });

function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing "${key}" in ${envFile}`);
  }
  return value;
}

export const ENV = {
  name: selected as EnvName,
  baseUrl: required('BASE_URL'),
  username: required('APP_USERNAME'),
  password: required('APP_PASSWORD'),
  BOOKING_BASE_URL: required('APP_PASSWORD'),
  BOOKING_ADMIN_USERNAME: required('APP_PASSWORD'),
  BOOKING_ADMIN_PASSWORD: required('APP_PASSWORD'),
  useStorageState: /^(true|yes|1)$/i.test(process.env.USE_STORAGE_STATE ?? 'false'),
  /** Booking app (UI + REST API) used by tests/api and tests/hybrid. */
  booking: {
    baseUrl: required('BOOKING_BASE_URL'),
    adminUsername: required('BOOKING_ADMIN_USERNAME'),
    adminPassword: required('BOOKING_ADMIN_PASSWORD'),
  },
};
