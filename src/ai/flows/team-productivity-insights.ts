'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing insights into team productivity based on commit history and other activity metrics.
 *
 * - getTeamProductivityInsights - An exported function that returns a summary of team productivity insights.
 * - TeamProductivityInsightsInput - The input type for the getTeamProductivityInsights function.
 * - TeamProductivityInsightsOutput - The output type for the getTeamProductivityInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TeamProductivityInsightsInputSchema = z.object({
  repoId: z.string().describe('The ID of the repository to analyze.'),
  teamId: z.string().describe('The ID of the team to analyze.'),
});
export type TeamProductivityInsightsInput = z.infer<typeof TeamProductivityInsightsInputSchema>;

const TeamProductivityInsightsOutputSchema = z.object({
  summary: z.string().describe('A summary of the team productivity insights.'),
  keyMetrics: z.object({
    totalCommits: z.number().describe('The total number of commits made by the team.'),
    averageCommitsPerMember: z.number().describe('The average number of commits per team member.'),
    averageCommitSize: z.number().describe('The average size of commits (lines of code changed).'),
    issueResolutionTime: z.string().describe('The average time it takes to resolve issues.'),
    pullRequestAcceptanceRate: z.number().describe('The rate at which pull requests are accepted.'),
  }).describe('Key metrics related to team productivity.'),
  recommendations: z.array(z.string()).describe('Recommendations for improving team productivity.'),
});
export type TeamProductivityInsightsOutput = z.infer<typeof TeamProductivityInsightsOutputSchema>;

export async function getTeamProductivityInsights(input: TeamProductivityInsightsInput): Promise<TeamProductivityInsightsOutput> {
  return teamProductivityInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'teamProductivityInsightsPrompt',
  input: {schema: TeamProductivityInsightsInputSchema},
  output: {schema: TeamProductivityInsightsOutputSchema},
  prompt: `You are an AI assistant helping team leads understand their team's productivity.

  Analyze the provided data for repository {{repoId}} and team {{teamId}} and generate a summary of key insights, including key metrics and recommendations for improvement.

  Provide a concise summary, highlight key metrics such as total commits, average commits per member, commit size, issue resolution time and pull request acceptance rate.

  Offer actionable recommendations to the team lead to improve their team's efficiency and effectiveness.
  Ensure that the output is well structured and easy to understand.
  `,
});

const teamProductivityInsightsFlow = ai.defineFlow(
  {
    name: 'teamProductivityInsightsFlow',
    inputSchema: TeamProductivityInsightsInputSchema,
    outputSchema: TeamProductivityInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
