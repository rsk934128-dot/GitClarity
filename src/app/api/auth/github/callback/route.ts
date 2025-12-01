import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { createSession } from '@/lib/session';
import type { User } from '@/lib/types';
import * as jose from 'jose';

const GITHUB_ACCESS_TOKEN_URL = 'https://github.com/login/oauth/access_token';
const GITHUB_USER_API_URL = 'https://api.github.com/user';

async function getAccessToken(code: string) {
  const response = await fetch(GITHUB_ACCESS_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID!,
      client_secret: process.env.GITHUB_CLIENT_SECRET!,
      code,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch access token');
  }
  return response.json();
}

async function getGithubUser(accessToken: string) {
  const response = await fetch(GITHUB_USER_API_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user data from GitHub');
  }
  return response.json();
}

async function encryptToken(token: string): Promise<string> {
    const secret = new TextEncoder().encode(process.env.TOKEN_ENCRYPTION_KEY!);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipher = new globalThis.crypto.subtle.AesGcmParams({ name: 'AES-GCM', iv });
    const encrypted = await globalThis.crypto.subtle.encrypt(cipher, await globalThis.crypto.subtle.importKey('raw', secret, 'AES-GCM', true, ['encrypt']), new TextEncoder().encode(token));
    return `${Buffer.from(iv).toString('hex')}:${Buffer.from(encrypted).toString('hex')}`;
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const storedState = req.cookies.get('github_oauth_state')?.value;

  if (!code || !state || state !== storedState) {
    return NextResponse.redirect(new URL('/?error=invalid_state', req.url));
  }

  try {
    const { access_token: accessToken } = await getAccessToken(code);
    const ghUser = await getGithubUser(accessToken);

    const user: User = {
      id: String(ghUser.id),
      login: ghUser.login,
      name: ghUser.name || ghUser.login,
      avatar: ghUser.avatar_url,
    };
    
    const userRef = db.collection('users').doc(user.id);
    await userRef.set({ ...user, updatedAt: new Date() }, { merge: true });

    const encryptedToken = await encryptToken(accessToken);
    await db.collection('tokens').doc(user.id).set({
      accessToken: encryptedToken,
      updatedAt: new Date(),
    });

    const teamSnapshot = await db.collection('teams').where('ownerId', '==', user.id).limit(1).get();
    if (teamSnapshot.empty) {
      const teamRef = db.collection('teams').doc();
      await teamRef.set({
        name: `${user.login}'s team`,
        ownerId: user.id,
        members: [user.id],
        createdAt: new Date(),
      });
    }

    await createSession(user);
    
    const response = NextResponse.redirect(new URL('/dashboard', req.url));
    response.cookies.delete('github_oauth_state');
    return response;

  } catch (error) {
    console.error('GitHub OAuth Callback Error:', error);
    return NextResponse.redirect(new URL('/?error=auth_failed', req.url));
  }
}
