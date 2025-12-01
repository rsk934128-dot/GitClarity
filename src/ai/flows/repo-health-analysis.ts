'use server';

/**
 * @fileOverview A Genkit flow for analyzing the health of a GitHub repository using AI.
 *
 * - analyzeRepoHealth - A function that analyzes the health of a repository.
 * - RepoHealthInput - The input type for the analyzeRepoHealth function.
 * - RepoHealthOutput - The return type for the analyzeRepoHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RepoHealthInputSchema = z.object({
  repoName: z.string().describe('The full name of the repository (e.g., owner/repo).'),
  ownerLogin: z.string().describe('The login of the owner of the repo.'),
  commitFrequency: z.number().describe('The number of commits per week.'),
  codeQualityScore: z.number().describe('A score representing the code quality (0-100).'),
  issueCount: z.number().describe('The number of open issues.'),
  pullRequestAcceptanceRate: z
    .number()
    .describe('The rate at which pull requests are accepted (0-100).'),
});
export type RepoHealthInput = z.infer<typeof RepoHealthInputSchema>;

const RepoHealthOutputSchema = z.object({
  healthScore: z.number().describe('An overall health score for the repository (0-100).'),
  insights: z.string().describe('AI-generated insights and recommendations for the repository.'),
});
export type RepoHealthOutput = z.infer<typeof RepoHealthOutputSchema>;

export async function analyzeRepoHealth(input: RepoHealthInput): Promise<RepoHealthOutput> {
  return analyzeRepoHealthFlow(input);
}

const prompt = ai.definePrompt({
  name: 'repoHealthAnalysisPrompt',
  input: {schema: RepoHealthInputSchema},
  output: {schema: RepoHealthOutputSchema},
  prompt: `You are an AI expert in assessing the health and maintainability of GitHub repositories.

  Based on the following metrics and information about the repository, provide an overall health score (0-100) and detailed insights with actionable recommendations for improvement.

  Repository Name: {{{repoName}}}
  Owner Login: {{{ownerLogin}}}
  Commit Frequency (commits per week): {{{commitFrequency}}}
  Code Quality Score (0-100): {{{codeQualityScore}}}
  Number of Open Issues: {{{issueCount}}}
  Pull Request Acceptance Rate (0-100): {{{pullRequestAcceptanceRate}}}

  Consider factors such as code quality, activity, community engagement, and potential risks.
`,
});

const analyzeRepoHealthFlow = ai.defineFlow(
  {
    name: 'analyzeRepoHealthFlow',
    inputSchema: RepoHealthInputSchema,
    outputSchema: RepoHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
