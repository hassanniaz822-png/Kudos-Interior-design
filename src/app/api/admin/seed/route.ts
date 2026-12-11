import { NextResponse } from 'next/server';
import { seedDatabase } from '@/db/seed';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403 }
    );
  }

  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  try {
    const result = await seedDatabase();
    if (!result.seeded) {
      return NextResponse.json(result, { status: 503 });
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error('Database seed endpoint error:', error);
    return NextResponse.json(
      { seeded: false, error: 'Failed to seed database.' },
      { status: 500 }
    );
  }
}
