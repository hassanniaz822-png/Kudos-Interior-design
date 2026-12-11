import { NextResponse } from 'next/server';
import { verifySameOrigin } from '@/lib/auth/guards';
import { getSessionCookieOptions, SESSION_COOKIE_NAME } from '@/lib/auth/jwt';

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(
    SESSION_COOKIE_NAME,
    '',
    getSessionCookieOptions(request, 0)
  );
  return response;
}
