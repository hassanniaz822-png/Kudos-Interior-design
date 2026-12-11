import { createHash, timingSafeEqual } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db/index';
import { users } from '@/db/schema';
import type { AdminSessionUser, UserRole } from '@/lib/auth/jwt';
import { hashPassword, verifyPassword } from '@/lib/auth/password';

interface MemoryUserRecord {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  passwordHash: string;
  isActive: boolean;
}

interface AuthPreviewStore {
  users: MemoryUserRecord[];
}

declare global {
  var __kudosAuthPreviewStore: AuthPreviewStore | undefined;
}

function getPreviewStore(): AuthPreviewStore {
  if (!globalThis.__kudosAuthPreviewStore) {
    globalThis.__kudosAuthPreviewStore = { users: [] };
  }
  return globalThis.__kudosAuthPreviewStore;
}

function constantTimeMatch(input: string, expected: string): boolean {
  const inputDigest = createHash('sha256').update(input).digest();
  const expectedDigest = createHash('sha256').update(expected).digest();
  return timingSafeEqual(inputDigest, expectedDigest);
}

export async function getAuthStatusSummary(): Promise<{
  dbConnected: boolean;
  needsSetup: boolean;
  envSeedConfigured: boolean;
}> {
  const dbConnected = isDatabaseConfigured();
  const envSeedConfigured = Boolean(
    process.env.SEED_ADMIN_EMAIL?.trim() &&
      process.env.SEED_ADMIN_PASSWORD?.trim()
  );

  if (dbConnected) {
    try {
      const db = getDb()!;
      const existingAdmins = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.role, 'admin'))
        .limit(1);

      return {
        dbConnected: true,
        needsSetup: existingAdmins.length === 0 && !envSeedConfigured,
        envSeedConfigured,
      };
    } catch {
      return {
        dbConnected: false,
        needsSetup:
          !envSeedConfigured &&
          !getPreviewStore().users.some((u) => u.role === 'admin'),
        envSeedConfigured,
      };
    }
  }

  const hasClaimedAdmin = getPreviewStore().users.some(
    (u) => u.role === 'admin'
  );

  return {
    dbConnected: false,
    needsSetup: !envSeedConfigured && !hasClaimedAdmin,
    envSeedConfigured,
  };
}

export type AuthAttemptResult =
  | { ok: true; user: AdminSessionUser }
  | { ok: false; status: 401 | 500; error: string };

export async function authenticateUser(
  emailInput: string,
  passwordInput: string
): Promise<AuthAttemptResult> {
  const email = emailInput.trim().toLowerCase();

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD?.trim();
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || 'Studio Admin';

  // When SEED_ADMIN_EMAIL & SEED_ADMIN_PASSWORD are configured in env,
  // treat them as authoritative and sync any existing DB password hash.
  if (adminEmail && adminPassword && email === adminEmail) {
    const matchesEnvPassword =
      constantTimeMatch(passwordInput, adminPassword) ||
      constantTimeMatch(passwordInput.trim(), adminPassword);

    if (!matchesEnvPassword) {
      return {
        ok: false,
        status: 401,
        error: 'Invalid email or password.',
      };
    }

    const db = getDb();
    if (db && isDatabaseConfigured()) {
      try {
        const existingRows = await db
          .select()
          .from(users)
          .where(eq(users.email, adminEmail))
          .limit(1);

        const freshPasswordHash = hashPassword(adminPassword);
        const existing = existingRows[0];

        if (existing) {
          const [updated] = await db
            .update(users)
            .set({
              name: existing.name || adminName,
              role: 'admin',
              passwordHash: freshPasswordHash,
              isActive: true,
              updatedAt: new Date(),
            })
            .where(eq(users.id, existing.id))
            .returning();

          return {
            ok: true,
            user: {
              userId: String(updated.id),
              email: updated.email,
              name: updated.name,
              role: 'admin',
            },
          };
        }

        const [created] = await db
          .insert(users)
          .values({
            email: adminEmail,
            name: adminName,
            role: 'admin',
            passwordHash: freshPasswordHash,
            isActive: true,
          })
          .returning();

        return {
          ok: true,
          user: {
            userId: String(created.id),
            email: created.email,
            name: created.name,
            role: 'admin',
          },
        };
      } catch (error) {
        console.error('Database admin sync error:', error);
        return {
          ok: false,
          status: 500,
          error:
            'Database error while syncing administrator credentials. Verify DATABASE_URL and database schema.',
        };
      }
    }

    return {
      ok: true,
      user: {
        userId: 'env-admin',
        email: adminEmail,
        name: adminName,
        role: 'admin',
      },
    };
  }

  // Database mode (Neon PostgreSQL)
  const db = getDb();
  if (db && isDatabaseConfigured()) {
    try {
      const rows = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);
      const user = rows[0];
      if (!user || !user.isActive || user.role !== 'admin') {
        return {
          ok: false,
          status: 401,
          error: 'Invalid email or password.',
        };
      }

      if (!verifyPassword(passwordInput, user.passwordHash)) {
        return {
          ok: false,
          status: 401,
          error: 'Invalid email or password.',
        };
      }

      return {
        ok: true,
        user: {
          userId: String(user.id),
          email: user.email,
          name: user.name,
          role: user.role,
        },
      };
    } catch (error) {
      console.error('Database authentication error:', error);
      return {
        ok: false,
        status: 500,
        error:
          'Database error during login. Please verify DATABASE_URL and that database tables exist.',
      };
    }
  }

  // Preview fallback in-memory store
  const store = getPreviewStore();
  const matched = store.users.find(
    (u) => u.email === email && u.isActive && u.role === 'admin'
  );
  if (matched && verifyPassword(passwordInput, matched.passwordHash)) {
    return {
      ok: true,
      user: {
        userId: matched.id,
        email: matched.email,
        name: matched.name,
        role: matched.role,
      },
    };
  }

  return {
    ok: false,
    status: 401,
    error: 'Invalid email or password.',
  };
}

export async function bootstrapFirstAdmin(input: {
  name: string;
  email: string;
  password: string;
}): Promise<
  | { ok: true; user: AdminSessionUser }
  | { ok: false; status: number; error: string }
> {
  const status = await getAuthStatusSummary();
  if (!status.needsSetup) {
    return {
      ok: false,
      status: 403,
      error:
        'Initial administrator account is already configured. Please sign in.',
    };
  }

  const normalizedEmail = input.email.trim().toLowerCase();
  const passwordHash = hashPassword(input.password);

  const db = getDb();
  if (db) {
    try {
      const [created] = await db
        .insert(users)
        .values({
          email: normalizedEmail,
          name: input.name.trim(),
          role: 'admin',
          passwordHash,
          isActive: true,
        })
        .returning();

      return {
        ok: true,
        user: {
          userId: String(created.id),
          email: created.email,
          name: created.name,
          role: created.role,
        },
      };
    } catch (error) {
      console.error('Failed to bootstrap admin in DB:', error);
      return {
        ok: false,
        status: 500,
        error: 'Unable to save administrator account in database.',
      };
    }
  }

  const store = getPreviewStore();
  const created: MemoryUserRecord = {
    id: `preview-admin-${Date.now()}`,
    email: normalizedEmail,
    name: input.name.trim(),
    role: 'admin',
    passwordHash,
    isActive: true,
  };
  store.users.push(created);

  return {
    ok: true,
    user: {
      userId: created.id,
      email: created.email,
      name: created.name,
      role: created.role,
    },
  };
}
