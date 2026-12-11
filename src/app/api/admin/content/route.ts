import { NextResponse } from 'next/server';
import { buildInitialSiteContent } from '@/data/adminSeedData';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { getWorkspaceState, updateSiteContentBlocks } from '@/lib/cms/store';
import { adminSiteContentSchema } from '@/lib/validations';

export async function GET() {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const { workspace } = await getWorkspaceState();
  return NextResponse.json({ siteContent: workspace.siteContent });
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
    const defaults = await updateSiteContentBlocks(buildInitialSiteContent());
    return NextResponse.json({ siteContent: defaults });
  }

  const parsed = adminSiteContentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? 'Invalid site content payload.',
      },
      { status: 400 }
    );
  }

  const siteContent = await updateSiteContentBlocks(parsed.data);
  return NextResponse.json({ siteContent });
}
