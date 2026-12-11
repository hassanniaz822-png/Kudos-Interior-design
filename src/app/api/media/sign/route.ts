import { NextResponse } from 'next/server';
import { requireAuth, verifySameOrigin } from '@/lib/auth/guards';
import {
  createCloudinaryUploadSignature,
  getCloudinaryConfig,
} from '@/lib/cloudinary';
import { cloudinarySignRequestSchema } from '@/lib/validations';

export async function GET() {
  const auth = await requireAuth(['admin']);
  if (!auth.ok) {
    return auth.response;
  }

  const config = getCloudinaryConfig();
  return NextResponse.json({
    configured: Boolean(config),
    cloudName: config?.cloudName ?? null,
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

  let body: unknown = {};
  try {
    const raw = await request.text();
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = cloudinarySignRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ??
          'Invalid Cloudinary upload options.',
      },
      { status: 400 }
    );
  }

  const folder =
    parsed.data.folder ?? `kudos-interiors/${parsed.data.category}`;

  const signed = createCloudinaryUploadSignature({ folder });
  if (!signed) {
    return NextResponse.json(
      {
        configured: false,
        error:
          'Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured. You can still register verified image URLs directly.',
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    configured: true,
    ...signed,
  });
}
