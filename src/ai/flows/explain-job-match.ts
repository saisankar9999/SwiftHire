'use server';

/**
 * @fileOverview A flow to explain why a job was recommended to a job seeker.
 *
 * - explainJobMatch - A function that takes a candidate profile and a job description and returns an explanation of why the job was recommended.
 * - ExplainJobMatchInput - The input type for the explainJobMatch function.
 * - ExplainJobMatchOutput - The return type for the explainJobMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainJobMatchInputSchema = z.object({
  candidateProfile: z
    .string()
    .describe('The candidate profile, as a JSON string.'),
  jobDescription: z.string().describe('The job description, as a JSON string.'),
});
export type ExplainJobMatchInput = z.infer<typeof ExplainJobMatchInputSchema>;

const ExplainJobMatchOutputSchema = z.object({
  explanation: z.string().describe('The explanation of why the job was recommended.'),
});
export type ExplainJobMatchOutput = z.infer<typeof ExplainJobMatchOutputSchema>;

export async function explainJobMatch(
  input: ExplainJobMatchInput
): Promise<ExplainJobMatchOutput> {
  return explainJobMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainJobMatchPrompt',
  input: {schema: ExplainJobMatchInputSchema},
  output: {schema: ExplainJobMatchOutputSchema},
  prompt: `You are an expert career advisor. You are explaining to a job seeker why a particular job was recommended to them.

  Here is the candidate's profile:
  {{candidateProfile}}

  Here is the job description:
  {{jobDescription}}

  Explain the match in terms of skills overlap, recency, seniority, location, and visa/remote flags. Be concise and easy to understand.
  `,
});

const explainJobMatchFlow = ai.defineFlow(
  {
    name: 'explainJobMatchFlow',
    inputSchema: ExplainJobMatchInputSchema,
    outputSchema: ExplainJobMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
