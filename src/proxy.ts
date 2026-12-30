import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from '@/lib/session/constants';
import { createSessionToken, isSessionToken } from '@/lib/session/token';

/**
 * Ensures a session token cookie exists before the registration form is shown.
 */
export function proxy(request: NextRequest) {
  const existing = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (isSessionToken(existing)) {
    return NextResponse.next();
  }

  const token = createSessionToken();
  const response = NextResponse.next();

  request.cookies.set(SESSION_COOKIE_NAME, token);
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return response;
}

export const config = {
  matcher: ['/', '/character'],
};
