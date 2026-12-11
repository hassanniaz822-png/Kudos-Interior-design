import { neon } from '@neondatabase/serverless';
import { and, eq, sql } from 'drizzle-orm';
import { loadDatabaseEnv } from '@/db/env';
import { getDb, isDatabaseConfigured } from '@/db/index';
import { users } from '@/db/schema';

const EXPECTED_TABLES = [
  'users',
  'hero_slides',
  'site_content_blocks',
  'media_assets',
  'projects',
  'testimonials',
  'inquiries',
  'newsletter_subscribers',
] as const;

async function verifyDatabase() {
  const loadedEnv = loadDatabaseEnv();
  if (!isDatabaseConfigured()) {
    console.error(
      'Database verification failed: DATABASE_URL is missing in environment and .env.local/.env.'
    );
    process.exit(1);
  }

  const db = getDb();
  if (!db) {
    console.error('Database verification failed: Could not initialize Drizzle client.');
    process.exit(1);
  }

  const rawSql = neon(process.env.DATABASE_URL!.trim());
  const tableRows = await rawSql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
  `;

  const existingTables = new Set(
    tableRows.map((row) => String((row as { table_name: unknown }).table_name))
  );

  const missingTables = EXPECTED_TABLES.filter((t) => !existingTables.has(t));
  if (missingTables.length > 0) {
    console.error(
      `Database verification failed: Missing tables in public schema: ${missingTables.join(', ')}. Run "npm run db:push" first.`
    );
    process.exit(1);
  }

  const countRows = await db.execute(sql`
    SELECT
      (SELECT count(*)::int FROM users) AS users_count,
      (SELECT count(*)::int FROM hero_slides) AS hero_slides_count,
      (SELECT count(*)::int FROM site_content_blocks) AS site_content_blocks_count,
      (SELECT count(*)::int FROM media_assets) AS media_assets_count,
      (SELECT count(*)::int FROM projects) AS projects_count,
      (SELECT count(*)::int FROM testimonials) AS testimonials_count,
      (SELECT count(*)::int FROM inquiries) AS inquiries_count,
      (SELECT count(*)::int FROM newsletter_subscribers) AS newsletter_subscribers_count
  `);

  const activeAdmins = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      isActive: users.isActive,
    })
    .from(users)
    .where(and(eq(users.role, 'admin'), eq(users.isActive, true)));

  const seedEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const matchedSeedAdmin = seedEmail
    ? activeAdmins.some((admin) => admin.email.toLowerCase() === seedEmail)
    : activeAdmins.length > 0;

  if (activeAdmins.length === 0 || !matchedSeedAdmin) {
    console.error(
      seedEmail
        ? `Database verification failed: Seeded admin user "${seedEmail}" is missing or inactive in users table. Run "npm run db:seed".`
        : 'Database verification failed: No active admin user found in users table. Run "npm run db:seed".'
    );
    process.exit(1);
  }

  console.log(
    JSON.stringify(
      {
        verified: true,
        loadedEnvFiles: loadedEnv,
        tablesVerified: EXPECTED_TABLES,
        counts: countRows.rows?.[0] ?? null,
        activeAdmins: activeAdmins.map((admin) => ({
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: admin.role,
        })),
      },
      null,
      2
    )
  );
}

verifyDatabase().catch((error) => {
  console.error('Database verification error:', error);
  process.exit(1);
});
