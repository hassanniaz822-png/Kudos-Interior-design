import { NextResponse, type NextRequest } from 'next/server';
import {
  hasConfiguredJwtSecret,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from '@/lib/auth/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const hasSecret = hasConfiguredJwtSecret();

  if (pathname === '/admin/login') {
    if (token && hasSecret) {
      const session = await verifySessionToken(token);
      if (session) {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/api/admin') || pathname.startsWith('/api/media')) {
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    if (hasSecret) {
      const session = await verifySessionToken(token);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid or expired session.' },
          { status: 401 }
        );
      }
    }

    return NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    if (!token) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (hasSecret) {
      const session = await verifySessionToken(token);
      if (!session) {
        const loginUrl = new URL('/admin/login', request.url);
        loginUrl.searchParams.set('next', pathname);
        const response = NextResponse.redirect(loginUrl);
        response.cookies.delete(SESSION_COOKIE_NAME);
        return response;
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/api/media/:path*'],
};
