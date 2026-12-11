import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { createMediaAssetRecord, listMediaAssets } from '@/lib/cms/store';
import { mediaAssetInputSchema, mediaQuerySchema } from '@/lib/validations';

export async function GET(request: Request) {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const { searchParams } = new URL(request.url);
  const queryParsed = mediaQuerySchema.safeParse({
    category: searchParams.get('category') ?? undefined,
    q: searchParams.get('q') ?? undefined,
  });

  if (!queryParsed.success) {
    return NextResponse.json(
      { error: 'Invalid media query parameters.' },
      { status: 400 }
    );
  }

  const assets = await listMediaAssets(queryParsed.data);
  return NextResponse.json({ assets });
}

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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = mediaAssetInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid media asset data.' },
      { status: 400 }
    );
  }

  const asset = await createMediaAssetRecord(parsed.data);
  return NextResponse.json({ asset }, { status: 201 });
}
