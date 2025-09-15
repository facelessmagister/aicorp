import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Guest authentication is no longer supported
  // Redirect to login page
  return NextResponse.redirect(new URL('/login', request.url));
}
