'use server';
/**
 * @fileOverview Generates summaries of code reviews, highlighting key issues and suggesting improvements.
 *
 * - generateCodeReviewSummary - A function that handles the code review summary generation process.
 * - GenerateCodeReviewSummaryInput - The input type for the generateCodeReviewSummary function.
 * - GenerateCodeReviewSummaryOutput - The return type for the generateCodeReviewSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeReviewSummaryInputSchema = z.object({
  pullRequestDiff: z
    .string()
    .describe('The diff of the pull request to be reviewed.'),
});
export type GenerateCodeReviewSummaryInput = z.infer<typeof GenerateCodeReviewSummaryInputSchema>;

const GenerateCodeReviewSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the code review, highlighting key issues and suggestions for improvement.'),
});
export type GenerateCodeReviewSummaryOutput = z.infer<typeof GenerateCodeReviewSummaryOutputSchema>;

export async function generateCodeReviewSummary(input: GenerateCodeReviewSummaryInput): Promise<GenerateCodeReviewSummaryOutput> {
  return generateCodeReviewSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeReviewSummaryPrompt',
  input: {schema: GenerateCodeReviewSummaryInputSchema},
  output: {schema: GenerateCodeReviewSummaryOutputSchema},
  prompt: `You are an expert code reviewer. Please provide a summary of the following code review diff, highlighting key issues and suggesting improvements:\n\nDiff:\n{{{pullRequestDiff}}}`,
});

const generateCodeReviewSummaryFlow = ai.defineFlow(
  {
    name: 'generateCodeReviewSummaryFlow',
    inputSchema: GenerateCodeReviewSummaryInputSchema,
    outputSchema: GenerateCodeReviewSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
