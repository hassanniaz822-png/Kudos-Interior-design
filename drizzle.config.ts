import { defineConfig } from 'drizzle-kit';
import { loadDatabaseEnv } from './src/db/env';

loadDatabaseEnv();

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
});
