import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { getWorkspaceState } from '@/lib/cms/store';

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
    counts: {
      heroSlides: workspace.slides.length,
      mediaAssets: workspace.mediaAssets.length,
      projects: workspace.projects.length,
      testimonials: workspace.testimonials.length,
      inquiries: workspace.inquiries.length,
    },
  });
}
