import 'dotenv/config';

import path from 'node:path';

const ROOT_DIR = path.resolve(__dirname, '..', '..');

const parseNumber = (value: string | undefined, fallback: number): number => {
  if (!value) {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const config = {
  port: parseNumber(process.env.PORT, 8080),
  maxResults: parseNumber(process.env.MAX_RESULTS, 20),
  datasetPath: process.env.DATASET_PATH
    ? path.resolve(process.env.DATASET_PATH)
    : path.join(ROOT_DIR, 'adresses.json'),
};

