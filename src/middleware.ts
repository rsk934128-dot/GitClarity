import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSession } from './lib/session';

export async function middleware(request: NextRequest) {
  const session = await getSession();
  const pathname = request.nextUrl.pathname;

  const isAuthPage = pathname === '/login';
  const isDashboardPath = pathname.startsWith('/dashboard');

  // If user is not logged in, and tries to access a protected route, redirect to login
  if (!session && isDashboardPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user is logged in, prevent them from accessing login page or landing page
  if (session && (isAuthPage || pathname === '/')) {
     return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
