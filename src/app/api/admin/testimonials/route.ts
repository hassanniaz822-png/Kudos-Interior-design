import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { createTestimonialRecord, listTestimonials } from '@/lib/cms/store';
import { projectsQuerySchema, testimonialInputSchema } from '@/lib/validations';

export async function GET(request: Request) {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const { searchParams } = new URL(request.url);
  const queryParsed = projectsQuerySchema.safeParse({
    category: searchParams.get('category') ?? undefined,
  });

  if (!queryParsed.success) {
    return NextResponse.json(
      { error: 'Invalid testimonials query parameters.' },
      { status: 400 }
    );
  }

  const testimonials = await listTestimonials(queryParsed.data);
  return NextResponse.json({ testimonials });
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

  const parsed = testimonialInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? 'Invalid testimonial payload.',
      },
      { status: 400 }
    );
  }

  const testimonial = await createTestimonialRecord({
    ...parsed.data,
    rating: parsed.data.rating as 1 | 2 | 3 | 4 | 5,
  });
  return NextResponse.json({ testimonial }, { status: 201 });
}
