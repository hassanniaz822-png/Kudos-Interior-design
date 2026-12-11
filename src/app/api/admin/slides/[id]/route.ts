import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { deleteHeroSlideById, updateHeroSlideById } from '@/lib/cms/store';
import { heroSlidePatchSchema } from '@/lib/validations';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  if (!id || id.length > 160) {
    return NextResponse.json({ error: 'Invalid slide ID.' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = heroSlidePatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid slide update.' },
      { status: 400 }
    );
  }

  const slide = await updateHeroSlideById(id, parsed.data);
  if (!slide) {
    return NextResponse.json({ error: 'Slide not found.' }, { status: 404 });
  }

  return NextResponse.json({ slide });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const deleted = await deleteHeroSlideById(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Slide not found.' }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
