import { NextResponse } from 'next/server';
import { verifySameOrigin } from '@/lib/auth/guards';
import { createInquiryRecord } from '@/lib/cms/store';
import { inquiryCreateSchema } from '@/lib/validations';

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

  const parsed = inquiryCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ??
          'Please check the required consultation fields.',
      },
      { status: 400 }
    );
  }

  try {
    const result = await createInquiryRecord(parsed.data);
    return NextResponse.json(
      {
        ok: true,
        mode: result.mode,
        inquiry: {
          id: result.inquiry.id,
          submittedDate: result.inquiry.submittedDate,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Public inquiry submission error:', error);
    return NextResponse.json(
      { error: 'Unable to submit your request right now. Please try again.' },
      { status: 500 }
    );
  }
}
