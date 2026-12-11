import { NextResponse } from 'next/server';
import { verifySameOrigin } from '@/lib/auth/guards';
import {
  getJwtConfigError,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/auth/jwt';
import { bootstrapFirstAdmin } from '@/lib/auth/store';
import { firstRunSetupSchema } from '@/lib/validations';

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

  const parsed = firstRunSetupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid setup payload.' },
      { status: 400 }
    );
  }

  const result = await bootstrapFirstAdmin(parsed.data);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const token = await signSessionToken(result.user);
  const response = NextResponse.json(
    {
      authenticated: true,
      user: result.user,
    },
    { status: 201 }
  );

  response.cookies.set(
    SESSION_COOKIE_NAME,
    token,
    getSessionCookieOptions(request)
  );
  return response;
}
