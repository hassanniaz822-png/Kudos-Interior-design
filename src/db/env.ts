import { existsSync } from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

let envLoaded = false;

/**
 * Loads environment variables for CLI database commands (`db:push`, `db:seed`, `db:verify`)
 * following Next.js precedence: existing process.env > .env.local > .env.
 */
export function loadDatabaseEnv(cwd = process.cwd()): string[] {
  if (envLoaded) {
    return [];
  }

  const loadedFiles: string[] = [];
  const candidates = ['.env.local', '.env'];

  for (const filename of candidates) {
    const filePath = path.resolve(cwd, filename);
    if (existsSync(filePath)) {
      dotenv.config({
        path: filePath,
        override: false,
        quiet: true,
      });
      loadedFiles.push(filename);
    }
  }

  envLoaded = true;
  return loadedFiles;
}
