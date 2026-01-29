import { NextResponse, type NextRequest } from 'next/server';
import { getSession } from '@/lib/session';
import { db } from '@/lib/firebase-admin';
import { analyzeRepoHealth } from '@/ai/flows/repo-health-analysis';
import type { Repository, RepoAnalysis } from '@/lib/types';

export async function POST(
  req: NextRequest,
  { params }: { params: { repoId: string } }
) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { repoId } = params;

  try {
    const repoRef = db.collection('repositories').doc(repoId);
    const repoDoc = await repoRef.get();

    if (!repoDoc.exists) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 });
    }

    const repository = repoDoc.data() as Repository;

    // --- Phase-B: Analytics Engine (Mock Implementation) ---
    // In a real scenario, this would involve fetching data from GitHub,
    // analyzing commits, PRs, and issues to generate these metrics.
    // For now, we'll use mock data to demonstrate the flow.
    const mockInput = {
      repoName: repository.fullName,
      ownerLogin: repository.ownerLogin,
      commitFrequency: Math.floor(Math.random() * 20) + 1, // Commits per week
      codeQualityScore: Math.floor(Math.random() * 40) + 60, // Score 60-100
      issueCount: Math.floor(Math.random() * 50), // Open issues
      pullRequestAcceptanceRate: Math.floor(Math.random() * 30) + 70, // Rate 70-100%
    };
    // --- End of Mock Implementation ---

    // Call the Genkit AI flow
    const analysisResult = await analyzeRepoHealth(mockInput);

    const analysisData: Omit<RepoAnalysis, 'id'> = {
        repoId: repository.id,
        healthScore: analysisResult.healthScore,
        insights: analysisResult.insights,
        analyzedAt: new Date(),
    };

    const analysisRef = db.collection('repo_analysis').doc();
    await analysisRef.set(analysisData);

    // Update the lastScan timestamp on the repository
    const scanDate = new Date();
    await repoRef.update({ lastScan: scanDate });

    return NextResponse.json({ 
        analysis: { ...analysisData, id: analysisRef.id },
        lastScan: scanDate 
    });

  } catch (error) {
    console.error(`Error scanning repository ${repoId}:`, error);
    return NextResponse.json(
      { error: 'Failed to scan repository' },
      { status: 500 }
    );
  }
}
