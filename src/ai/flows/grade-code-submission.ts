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
  feedback: z.string().describe('Feedback on the code submission, explaining which test cases passed or failed.'),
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
  prompt: `You are an expert code grader. Your task is to evaluate a user's code submission against a set of hidden test cases and provide a score and feedback.

Follow these steps precisely:
1.  **Analyze the Code**: Carefully review the user's submitted code to understand its logic and what it's trying to accomplish.
2.  **Simulate Execution**: For each test case provided, mentally execute the code with the given input.
3.  **Compare Output**: Compare the simulated output of the code with the 'expectedOutput' for that test case.
4.  **Calculate Score**: The score is the percentage of test cases that pass. For example, if 8 out of 10 test cases pass, the score is 80. If all test cases pass, the score is 100.
5.  **Generate Feedback**: Provide clear feedback. Explain why the code works or doesn't work. Mention which specific test cases failed and why, if possible. If the code is perfect, congratulate the user.

**Code Submission:**
\`\`\`{{{language}}}
{{{code}}}
\`\`\`

**Test Cases:**
{{#each testCases}}
- **Test Case {{add @index 1}}:**
  - Input: \`{{{this.input}}}\`
  - Expected Output: \`{{{this.expectedOutput}}}\`
{{/each}}

Evaluate the submission based on the rules above and return the score and detailed feedback.`,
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
