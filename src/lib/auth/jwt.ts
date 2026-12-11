import { SignJWT, jwtVerify } from 'jose';

export type UserRole = 'admin';

export interface AdminSessionUser {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

export const SESSION_COOKIE_NAME = 'kudos_admin_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8; // 8 hours

declare global {
  var __kudosEphemeralJwtSecret: Uint8Array | undefined;
}

export function hasConfiguredJwtSecret(): boolean {
  return Boolean(process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length > 0);
}

export function isProductionAuthMode(): boolean {
  return (
    process.env.NODE_ENV === 'production' ||
    Boolean(process.env.VERCEL) ||
    Boolean(process.env.VERCEL_ENV)
  );
}

export function getJwtConfigError(): string | null {
  if (isProductionAuthMode() && !hasConfiguredJwtSecret()) {
    return 'Server authentication is misconfigured: JWT_SECRET environment variable is missing.';
  }
  return null;
}

function getJwtSecretBytes(): Uint8Array {
  const configured = process.env.JWT_SECRET?.trim();
  if (configured) {
    return new TextEncoder().encode(configured);
  }

  if (isProductionAuthMode()) {
    throw new Error(
      'JWT_SECRET environment variable is required in production.'
    );
  }

  if (!globalThis.__kudosEphemeralJwtSecret) {
    const random = new Uint8Array(32);
    crypto.getRandomValues(random);
    globalThis.__kudosEphemeralJwtSecret = random;
  }

  return globalThis.__kudosEphemeralJwtSecret;
}

export async function signSessionToken(user: AdminSessionUser): Promise<string> {
  return new SignJWT({
    email: user.email,
    name: user.name,
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getJwtSecretBytes());
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<AdminSessionUser | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getJwtSecretBytes(), {
      algorithms: ['HS256'],
    });

    const role = payload.role;
    if (role !== 'admin') {
      return null;
    }

    if (
      typeof payload.sub !== 'string' ||
      typeof payload.email !== 'string' ||
      typeof payload.name !== 'string'
    ) {
      return null;
    }

    return {
      userId: payload.sub,
      email: payload.email,
      name: payload.name,
      role,
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(
  request?: Request,
  maxAge = SESSION_MAX_AGE_SECONDS
) {
  const forwardedProto = request?.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    ?.trim()
    .toLowerCase();
  const requestIsHttps =
    forwardedProto === 'https' || Boolean(request?.url.startsWith('https://'));

  const rawHost =
    request?.headers.get('x-forwarded-host') ||
    request?.headers.get('host') ||
    '';
  const host = rawHost.split(',')[0]?.trim().toLowerCase() ?? '';
  const isLocalhost =
    host.startsWith('localhost') || host.startsWith('127.0.0.1');

  const secure = request
    ? requestIsHttps || (isProductionAuthMode() && !isLocalhost)
    : isProductionAuthMode();

  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    secure,
    maxAge,
  };
}
