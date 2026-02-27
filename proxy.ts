import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip proxy logic for static assets and API routes
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.') // Skip files with extensions
  ) {
    return NextResponse.next();
  }

  // Example authentication logic (customize as needed)
  const isLoggedIn = request.cookies.has('session') || request.cookies.has('auth-token');

  // Protect authenticated routes
  if (!isLoggedIn && (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/clinics') ||
    pathname.startsWith('/admin')
  )) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  response.headers.set('x-middleware-cache', 'no-cache');
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)'
  ]
};
