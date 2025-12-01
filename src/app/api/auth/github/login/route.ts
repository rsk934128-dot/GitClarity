import { NextResponse } from 'next/server';

export async function GET() {
  const clientId = process.env.GITHUB_CLIENT_ID!;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/github/callback`;
  const state = Math.random().toString(36).slice(2);
  const scope = 'repo read:org user:email';

  // Store state in a temporary cookie for CSRF protection
  const response = NextResponse.redirect(
    `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=${encodeURIComponent(scope)}&state=${state}`
  );

  response.cookies.set('github_oauth_state', state, {
    path: '/',
    maxAge: 60 * 10, // 10 minutes
    httpOnly: true,
  });

  return response;
}
