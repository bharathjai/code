'use server';

/**
 * @fileOverview Automated code grading flow using Genkit.
 *
 * This file defines a Genkit flow for automatically evaluating code submissions
 * against hidden test cases and calculating a score based on correctness.
 *
 * @fileContents
 * - `gradeCodeSubmission`: Function to initiate the code grading flow.
 * - `GradeCodeSubmissionInput`: Input type for the `gradeCodeSubmission` function.
 * - `GradeCodeSubmissionOutput`: Output type for the `gradeCodeSubmission` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the code grading flow.
 */
const GradeCodeSubmissionInputSchema = z.object({
  code: z.string().describe('The code submitted by the user.'),
  language: z.string().describe('The programming language of the code.'),
  testCases: z.array(
    z.object({
      input: z.string().describe('The input for the test case.'),
      expectedOutput: z.string().describe('The expected output for the test case.'),
    })
  ).describe('An array of test cases, including hidden ones.'),
});

export type GradeCodeSubmissionInput = z.infer<typeof GradeCodeSubmissionInputSchema>;

/**
 * Output schema for the code grading flow.
 */
const GradeCodeSubmissionOutputSchema = z.object({
  score: z.number().describe('The score of the code submission (0-100).'),
  feedback: z.string().describe('Feedback on the code submission.'),
});

export type GradeCodeSubmissionOutput = z.infer<typeof GradeCodeSubmissionOutputSchema>;

/**
 * Wrapper function to initiate the code grading flow.
 * @param input - The input for the code grading flow.
 * @returns The output of the code grading flow.
 */
export async function gradeCodeSubmission(input: GradeCodeSubmissionInput): Promise<GradeCodeSubmissionOutput> {
  return gradeCodeSubmissionFlow(input);
}

/**
 * Prompt definition for the code grading flow.
 */
const gradeCodeSubmissionPrompt = ai.definePrompt({
  name: 'gradeCodeSubmissionPrompt',
  input: {schema: GradeCodeSubmissionInputSchema},
  output: {schema: GradeCodeSubmissionOutputSchema},
  prompt: `You are an expert code grader.

You will receive a code submission, the programming language, and an array of test cases with inputs and expected outputs.  The test cases are hidden and should be used to accurately assess the correctness and efficiency of the submitted code. Determine a score between 0 and 100, and return useful feedback to the user.

Code:
\`\`\`{{{language}}}
{{{code}}}\`\`\`

Test Cases:
{{#each testCases}}
Input:
\`\`\`
{{{this.input}}}
\`\`\`
Expected Output:
\`\`\`
{{{this.expectedOutput}}}
\`\`\`
{{/each}}

Score:`, // Handlebars syntax
});

/**
 * Flow definition for the code grading process.
 */
const gradeCodeSubmissionFlow = ai.defineFlow(
  {
    name: 'gradeCodeSubmissionFlow',
    inputSchema: GradeCodeSubmissionInputSchema,
    outputSchema: GradeCodeSubmissionOutputSchema,
  },
  async input => {
    const {output} = await gradeCodeSubmissionPrompt(input);
    return output!;
  }
);
