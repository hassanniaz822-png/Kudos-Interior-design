import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import {
  createHeroSlide,
  listSlides,
  reorderHeroSlides,
  resetHeroSlidesToDefaults,
} from '@/lib/cms/store';
import {
  heroSlideInputSchema,
  heroSlideReorderSchema,
} from '@/lib/validations';

export async function GET() {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const slides = await listSlides();
  return NextResponse.json({ slides });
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

  const parsed = heroSlideInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid hero slide data.' },
      { status: 400 }
    );
  }

  const slide = await createHeroSlide(parsed.data);
  return NextResponse.json({ slide }, { status: 201 });
}

export async function PUT(request: Request) {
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

  if (
    typeof body === 'object' &&
    body !== null &&
    (body as { action?: unknown }).action === 'reset'
  ) {
    const slides = await resetHeroSlidesToDefaults();
    return NextResponse.json({ slides });
  }

  const parsed = heroSlideReorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid slide order.' },
      { status: 400 }
    );
  }

  const slides = await reorderHeroSlides(parsed.data.orderedIds);
  return NextResponse.json({ slides });
}
