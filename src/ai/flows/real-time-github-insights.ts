'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing real-time insights into GitHub repositories.
 *
 * It includes the RealTimeGitHubInsightsInput and RealTimeGitHubInsightsOutput interfaces, as well as the
 * realTimeGitHubInsights function, which is the main entry point for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeGitHubInsightsInputSchema = z.object({
  repoUrl: z.string().describe('The URL of the GitHub repository to analyze.'),
});
export type RealTimeGitHubInsightsInput = z.infer<typeof RealTimeGitHubInsightsInputSchema>;

const RealTimeGitHubInsightsOutputSchema = z.object({
  insights: z.string().describe('Real-time insights into the GitHub repository.'),
});
export type RealTimeGitHubInsightsOutput = z.infer<typeof RealTimeGitHubInsightsOutputSchema>;

export async function realTimeGitHubInsights(input: RealTimeGitHubInsightsInput): Promise<RealTimeGitHubInsightsOutput> {
  return realTimeGitHubInsightsFlow(input);
}

const realTimeGitHubInsightsPrompt = ai.definePrompt({
  name: 'realTimeGitHubInsightsPrompt',
  input: {schema: RealTimeGitHubInsightsInputSchema},
  output: {schema: RealTimeGitHubInsightsOutputSchema},
  prompt: `You are an AI assistant that provides real-time insights into GitHub repositories.
  Analyze the GitHub repository at the following URL: {{repoUrl}}
  Provide insights into potential issues, code quality, and team productivity.
  Focus on real-time aspects and how quickly issues are addressed.
  Respond in markdown format.
  `,
});

const realTimeGitHubInsightsFlow = ai.defineFlow(
  {
    name: 'realTimeGitHubInsightsFlow',
    inputSchema: RealTimeGitHubInsightsInputSchema,
    outputSchema: RealTimeGitHubInsightsOutputSchema,
  },
  async input => {
    const {output} = await realTimeGitHubInsightsPrompt(input);
    return output!;
  }
);
