import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
  type AdminSessionUser,
  type UserRole,
} from '@/lib/auth/jwt';

export async function getServerSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function verifySameOrigin(request: Request): boolean {
  const originHeader = request.headers.get('origin');
  const refererHeader = request.headers.get('referer');
  const rawHost =
    request.headers.get('x-forwarded-host') || request.headers.get('host');
  const hostHeader = rawHost?.split(',')[0]?.trim();

  if (!hostHeader) {
    return true;
  }

  if (originHeader) {
    try {
      const originHost = new URL(originHeader).host;
      return originHost === hostHeader;
    } catch {
      return false;
    }
  }

  if (refererHeader) {
    try {
      const refererHost = new URL(refererHeader).host;
      return refererHost === hostHeader;
    } catch {
      return false;
    }
  }

  // Non-browser curl/API clients without Origin/Referer are allowed when verified by HttpOnly JWT
  return true;
}

export async function requireAuth(
  allowedRoles: UserRole[] = ['admin']
): Promise<
  | { ok: true; session: AdminSessionUser }
  | { ok: false; response: NextResponse }
> {
  const session = await getServerSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Authentication required. Please sign in at /admin/login.' },
        { status: 401 }
      ),
    };
  }

  if (!allowedRoles.includes(session.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Insufficient permissions for this action.' },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session };
}
