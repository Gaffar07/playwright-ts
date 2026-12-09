import { mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { ENV } from '../config/env';

const lines = [
  `Environment=${ENV.name.toUpperCase()}`,
  `Base_URL=${ENV.baseUrl}`,
  'Browser=Chromium',
  `Node_Version=${process.version}`,
  `OS=${os.platform()} ${os.release()}`,
  `Run_By=${process.env.CI ? 'GitHub Actions' : 'Local'}`,
  ...(process.env.GITHUB_RUN_NUMBER ? [`CI_Run_Number=${process.env.GITHUB_RUN_NUMBER}`] : []),
  ...(process.env.GITHUB_REF_NAME ? [`Branch=${process.env.GITHUB_REF_NAME}`] : []),
];

mkdirSync('allure-results', { recursive: true });
writeFileSync('allure-results/environment.properties', lines.join('\n') + '\n');
console.log('Wrote allure-results/environment.properties');