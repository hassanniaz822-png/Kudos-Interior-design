import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth/guards';
import { getAuthStatusSummary } from '@/lib/auth/store';

export async function GET() {
  const [session, summary] = await Promise.all([
    getServerSession(),
    getAuthStatusSummary(),
  ]);

  return NextResponse.json({
    authenticated: Boolean(session),
    user: session,
    dbConnected: summary.dbConnected,
    needsSetup: summary.needsSetup,
  });
}
