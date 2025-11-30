'use server';
/**
 * @fileOverview Generates a cover letter and interview talking points tailored to a specific job description.
 *
 * - generateCoverLetterAndTalkingPoints - A function that generates a cover letter and talking points.
 * - GenerateCoverLetterAndTalkingPointsInput - The input type for the generateCoverLetterAndTalkingPoints function.
 * - GenerateCoverLetterAndTalkingPointsOutput - The return type for the generateCoverLetterAndTalkingPoints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoverLetterAndTalkingPointsInputSchema = z.object({
  jobDescription: z.string().describe('The job description to tailor the cover letter and talking points to.'),
  candidateProfile: z.string().describe('The candidate profile, including skills and experience.'),
  companyInformation: z.string().describe('Information about the company.'),
});
export type GenerateCoverLetterAndTalkingPointsInput = z.infer<typeof GenerateCoverLetterAndTalkingPointsInputSchema>;

const GenerateCoverLetterAndTalkingPointsOutputSchema = z.object({
  coverLetter: z.string().describe('A cover letter tailored to the job description.'),
  talkingPoints: z.array(z.string()).describe('A list of interview talking points tailored to the job description.'),
});
export type GenerateCoverLetterAndTalkingPointsOutput = z.infer<typeof GenerateCoverLetterAndTalkingPointsOutputSchema>;

export async function generateCoverLetterAndTalkingPoints(
  input: GenerateCoverLetterAndTalkingPointsInput
): Promise<GenerateCoverLetterAndTalkingPointsOutput> {
  return generateCoverLetterAndTalkingPointsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCoverLetterAndTalkingPointsPrompt',
  input: {schema: GenerateCoverLetterAndTalkingPointsInputSchema},
  output: {schema: GenerateCoverLetterAndTalkingPointsOutputSchema},
  prompt: `You are an expert career coach helping job seekers tailor their application materials.

  Based on the job description, candidate profile, and company information provided, generate a cover letter and a list of 5 interview talking points.

  Job Description: {{{jobDescription}}}
  Candidate Profile: {{{candidateProfile}}}
  Company Information: {{{companyInformation}}}

  The cover letter should be concise (less than 150 words) and highlight the candidate's most relevant skills and experience for the job.
  The talking points should focus on demonstrating the candidate's qualifications and enthusiasm for the role and company.

  Format the talking points as a numbered list.
  `,
});

const generateCoverLetterAndTalkingPointsFlow = ai.defineFlow(
  {
    name: 'generateCoverLetterAndTalkingPointsFlow',
    inputSchema: GenerateCoverLetterAndTalkingPointsInputSchema,
    outputSchema: GenerateCoverLetterAndTalkingPointsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
