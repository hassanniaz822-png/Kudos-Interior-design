import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { listInquiries } from '@/lib/cms/store';
import { inquiriesQuerySchema } from '@/lib/validations';

export async function GET(request: Request) {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const { searchParams } = new URL(request.url);
  const queryParsed = inquiriesQuerySchema.safeParse({
    status: searchParams.get('status') ?? undefined,
    q: searchParams.get('q') ?? undefined,
  });

  if (!queryParsed.success) {
    return NextResponse.json(
      { error: 'Invalid inquiries query parameters.' },
      { status: 400 }
    );
  }

  const inquiries = await listInquiries(queryParsed.data);
  return NextResponse.json({ inquiries });
}
