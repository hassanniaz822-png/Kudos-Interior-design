import { NextResponse } from 'next/server';
import { verifySameOrigin } from '@/lib/auth/guards';
import { subscribeNewsletterEmail } from '@/lib/cms/store';
import { newsletterSubscribeSchema } from '@/lib/validations';

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403 }
    );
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

  const parsed = newsletterSubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ??
          'Please enter a valid email address.',
      },
      { status: 400 }
    );
  }

  try {
    const result = await subscribeNewsletterEmail(
      parsed.data.email,
      parsed.data.source
    );
    return NextResponse.json(
      {
        ok: true,
        subscribed: true,
        mode: result.mode,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Unable to subscribe right now. Please try again.' },
      { status: 500 }
    );
  }
}
