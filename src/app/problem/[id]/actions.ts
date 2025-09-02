
"use server";

import { gradeCodeSubmission, GradeCodeSubmissionInput } from "@/ai/flows/grade-code-submission";
import { problems, updateLeaderboard, markProblemAsSolved } from "@/lib/mock-data";

interface SubmissionPayload {
  problemId: string;
  language: string;
  code: string;
  teamName: string;
}

// Function to get a random subset of an array
function getRandomSubset<T>(array: T[], size: number): T[] {
  const shuffled = array.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
}

export async function handleCodeSubmission(payload: SubmissionPayload) {
  const problem = problems.find((p) => p.id === payload.problemId);

  if (!problem) {
    throw new Error("Problem not found");
  }

  // To avoid overwhelming the AI, we'll send a small, random sample of test cases for it to analyze.
  const testCaseSample = getRandomSubset(problem.hiddenTestCases, 5);

  const input: GradeCodeSubmissionInput = {
    problemTitle: problem.title,
    problemStatement: problem.statement,
    code: payload.code,
    language: payload.language,
    testCases: testCaseSample, // Send only the sample
  };

  try {
    const result = await gradeCodeSubmission(input);

    // If the submission is correct, update the leaderboard and mark as solved
    if (result.score === 100) {
        if (problem.points && payload.teamName) {
            updateLeaderboard(payload.teamName, problem.points);
            markProblemAsSolved(payload.teamName, payload.problemId);
        }
    }
    
    return result;
  } catch (error) {
    console.error("Error in gradeCodeSubmission flow:", error);
    // Re-throw or handle as needed
    throw new Error("Failed to grade submission due to a server-side error.");
  }
}
