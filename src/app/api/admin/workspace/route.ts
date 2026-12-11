import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { getWorkspaceState, resetWorkspaceToDefaults } from '@/lib/cms/store';

export async function GET() {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const { mode, workspace } = await getWorkspaceState();
  return NextResponse.json({
    mode,
    cloudinaryConfigured: isCloudinaryConfigured(),
    user: auth.session,
    workspace,
  });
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

  const workspace = await resetWorkspaceToDefaults();
  return NextResponse.json({ reset: true, workspace });
}
