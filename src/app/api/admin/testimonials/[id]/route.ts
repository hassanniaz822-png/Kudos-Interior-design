import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { deleteTestimonialById, updateTestimonialById } from '@/lib/cms/store';
import { testimonialPatchSchema } from '@/lib/validations';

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
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = testimonialPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid testimonial update.',
      },
      { status: 400 }
    );
  }

  const patchData = {
    ...parsed.data,
    rating:
      parsed.data.rating !== undefined
        ? (parsed.data.rating as 1 | 2 | 3 | 4 | 5)
        : undefined,
  };

  const testimonial = await updateTestimonialById(id, patchData);
  if (!testimonial) {
    return NextResponse.json(
      { error: 'Testimonial not found.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ testimonial });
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
  const deleted = await deleteTestimonialById(id);
  if (!deleted) {
    return NextResponse.json(
      { error: 'Testimonial not found.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true });
}
