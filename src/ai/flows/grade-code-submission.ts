
'use server';

/**
 * @fileOverview Automated code grading flow using Genkit.
 *
 * This file defines a Genkit flow for automatically evaluating code submissions
 * by analyzing their correctness against a problem description and test cases.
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
  problemTitle: z.string().describe('The title of the coding problem.'),
  problemStatement: z.string().describe('The full description of the coding problem.'),
  code: z.string().describe('The code submitted by the user.'),
  language: z.string().describe('The programming language of the code.'),
  testCases: z.array(
    z.object({
      input: z.string().describe('The input for the test case.'),
      expectedOutput: z.string().describe('The expected output for the test case.'),
    })
  ).describe('A sample of test cases to validate the code against.'),
});

export type GradeCodeSubmissionInput = z.infer<typeof GradeCodeSubmissionInputSchema>;

/**
 * Output schema for the code grading flow.
 */
const GradeCodeSubmissionOutputSchema = z.object({
  score: z.number().min(0).max(100).describe('The calculated score for the submission (0-100), based on the percentage of test cases passed.'),
  feedback: z.string().describe('Detailed, constructive feedback on the code submission, explaining logical errors, edge cases missed, and reasons for any failed test cases.'),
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
  prompt: `You are an expert programming contest judge. Your task is to review a code submission and determine its correctness. Do NOT attempt to execute the code. Instead, perform a logical analysis.

**Problem Statement:**
- **Title:** {{{problemTitle}}}
- **Description:** {{{problemStatement}}}

**User's Code Submission ({{{language}}}):**
\`\`\`
{{{code}}}
\`\`\`

**Your Task:**

1.  **Analyze the Code's Logic:** Carefully read the user's code. Understand the algorithm and approach they have taken to solve the problem.
2.  **Validate Against Test Cases:** For each of the provided test cases, determine if the user's code logic would produce the 'expectedOutput' given the 'input'.
    - **Test Cases:**
      {{#each testCases}}
      - **Test Case:** Input: \`{{{this.input}}}\`, Expected Output: \`{{{this.expectedOutput}}}\`
      {{/each}}
3.  **Calculate the Score:** Based on your analysis of the sample test cases, determine the percentage of them that the code would pass. This percentage is the final score. For example, if 4 out of 5 sample test cases would pass, the score is 80.
4.  **Generate Constructive Feedback:** Provide clear, helpful feedback.
    - If the code is perfect, congratulate the user and briefly explain why their solution is efficient and correct.
    - If the code fails, explain the logical flaws. Pinpoint the reason for failure on specific test cases. Suggest improvements or edge cases the user might have missed. Be encouraging.

Provide your final evaluation in the required JSON format.`,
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
