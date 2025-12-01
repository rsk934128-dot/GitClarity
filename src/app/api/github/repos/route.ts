import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { db } from '@/lib/firebase-admin';
import type { GhRepo, Repository } from '@/lib/types';
import * as jose from 'jose';

const GITHUB_USER_REPOS_API_URL = 'https://api.github.com/user/repos?per_page=100';

async function decryptToken(encryptedToken: string): Promise<string> {
    try {
        const secret = new TextEncoder().encode(process.env.TOKEN_ENCRYPTION_KEY!);
        const [ivHex, encryptedHex] = encryptedToken.split(':');
        if (!ivHex || !encryptedHex) {
            throw new Error('Invalid encrypted token format');
        }
        const iv = Buffer.from(ivHex, 'hex');
        const encrypted = Buffer.from(encryptedHex, 'hex');
        const key = await globalThis.crypto.subtle.importKey('raw', secret, 'AES-GCM', true, ['decrypt']);

        const decrypted = await globalThis.crypto.subtle.decrypt(
            { name: 'AES-GCM', iv },
            key,
            encrypted
        );
        return new TextDecoder().decode(decrypted);
    } catch (error) {
        console.error("Decryption failed:", error);
        throw new Error("Failed to decrypt access token.");
    }
}

async function getGithubRepos(accessToken: string): Promise<GhRepo[]> {
  const response = await fetch(GITHUB_USER_REPOS_API_URL, {
    headers: { 
        Authorization: `Bearer ${accessToken}`,
        'X-GitHub-Api-Version': '2022-11-28'
     },
     cache: 'no-store'
  });

  if (!response.ok) {
    console.error('GitHub API response error:', await response.text());
    throw new Error('Failed to fetch user repositories from GitHub');
  }
  return response.json();
}

export async function GET() {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const tokenDoc = await db.collection('tokens').doc(user.id).get();
    if (!tokenDoc.exists) {
        return NextResponse.json({ error: 'GitHub token not found' }, { status: 404 });
    }
    const { accessToken: encryptedToken } = tokenDoc.data()!;
    const accessToken = await decryptToken(encryptedToken);

    const ghRepos = await getGithubRepos(accessToken);

    const reposBatch = db.batch();
    const repos: Repository[] = [];

    const existingReposSnap = await db.collection('repositories').where('ownerId', '==', user.id).get();
    const existingReposMap = new Map<string, Repository>();
    existingReposSnap.forEach(doc => {
        const repo = doc.data() as Repository;
        existingReposMap.set(repo.id, repo);
    });

    ghRepos.forEach((ghRepo: GhRepo) => {
        const repoId = String(ghRepo.id);
        const existingRepo = existingReposMap.get(repoId);
        
        const repoData: Repository = {
            id: repoId,
            name: ghRepo.name,
            fullName: ghRepo.full_name,
            ownerLogin: ghRepo.owner.login,
            ownerId: String(ghRepo.owner.id),
            htmlUrl: ghRepo.html_url,
            private: ghRepo.private,
            lastScan: existingRepo ? existingRepo.lastScan : null,
            connectedAt: existingRepo ? existingRepo.connectedAt : new Date(),
        };

        if (String(ghRepo.owner.id) === user.id) { // Only sync repos owned by the user
          const repoRef = db.collection('repositories').doc(repoId);
          reposBatch.set(repoRef, repoData, { merge: true });
          repos.push(repoData);
        }
    });

    await reposBatch.commit();
    
    // Sort repos alphabetically by full name
    repos.sort((a, b) => a.fullName.localeCompare(b.fullName));

    return NextResponse.json({ repos });

  } catch (error) {
    console.error('Error fetching/syncing repositories:', error);
    return NextResponse.json({ error: 'Failed to sync repositories' }, { status: 500 });
  }
}
