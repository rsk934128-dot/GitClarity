import 'server-only';
import { cookies } from 'next/headers';
import { EncryptJWT, jwtDecrypt } from 'jose';
import type { User } from './types';
import type { NextRequest } from 'next/server';

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export async function createSession(user: User) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const session = await new EncryptJWT({ user, expires })
    .setProtectedHeader({ alg: 'dir', enc: 'A128CBC-HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .encrypt(encodedKey);

  cookies().set('session', session, {
    expires,
    httpOnly: true,
    path: '/',
  });
}

export async function getSession(): Promise<User | null> {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) {
    return null;
  }
  try {
    const { payload } = await jwtDecrypt(sessionCookie, encodedKey, {
      clockTolerance: 15,
    });
    return payload.user as User;
  } catch (error) {
    console.error('Failed to decrypt session:', error);
    return null;
  }
}

export async function getSessionFromRequest(req: NextRequest): Promise<User | null> {
  const sessionCookie = req.cookies.get('session')?.value;
  if (!sessionCookie) {
    return null;
  }
  try {
    const { payload } = await jwtDecrypt(sessionCookie, encodedKey, {
      clockTolerance: 15,
    });
    return payload.user as User;
  } catch (error) {
    console.error('Failed to decrypt session from request:', error);
    return null;
  }
}


export async function deleteSession() {
  cookies().delete('session');
}
