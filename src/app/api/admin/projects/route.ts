import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { createProjectRecord, listProjects } from '@/lib/cms/store';
import { projectInputSchema, projectsQuerySchema } from '@/lib/validations';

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
      { error: 'Invalid projects query parameters.' },
      { status: 400 }
    );
  }

  const projects = await listProjects(queryParsed.data);
  return NextResponse.json({ projects });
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

  const parsed = projectInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid project payload.' },
      { status: 400 }
    );
  }

  const project = await createProjectRecord(parsed.data);
  return NextResponse.json({ project }, { status: 201 });
}
