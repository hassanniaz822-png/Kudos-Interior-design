import { NextResponse } from 'next/server';
import { verifySameOrigin } from '@/lib/auth/guards';
import {
  getJwtConfigError,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/auth/jwt';
import { authenticateUser } from '@/lib/auth/store';
import { loginSchema } from '@/lib/validations';

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403 }
    );
  }

  const jwtError = getJwtConfigError();
  if (jwtError) {
    return NextResponse.json({ error: jwtError }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? 'Invalid credentials format.',
      },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  const authResult = await authenticateUser(
    normalizedEmail,
    parsed.data.password
  );

  if (!authResult.ok) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status }
    );
  }

  try {
    const token = await signSessionToken(authResult.user);
    const response = NextResponse.json({
      authenticated: true,
      user: authResult.user,
    });

    response.cookies.set(
      SESSION_COOKIE_NAME,
      token,
      getSessionCookieOptions(request)
    );
    return response;
  } catch (error) {
    console.error('JWT signing failure during login:', error);
    return NextResponse.json(
      {
        error:
          'Failed to create session token. Please check JWT_SECRET configuration.',
      },
      { status: 500 }
    );
  }
}
