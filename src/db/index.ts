import { neon } from '@neondatabase/serverless';
import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from './schema';

export type DatabaseClient = NeonHttpDatabase<typeof schema>;

declare global {
  var __kudosDrizzleDb: DatabaseClient | undefined;
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && (url.startsWith('postgres://') || url.startsWith('postgresql://')));
}

export function getDb(): DatabaseClient | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalThis.__kudosDrizzleDb) {
    const connectionString = process.env.DATABASE_URL!.trim();
    const sql = neon(connectionString);
    globalThis.__kudosDrizzleDb = drizzle(sql, { schema });
  }

  return globalThis.__kudosDrizzleDb;
}
