"use server";

import { gradeCodeSubmission, GradeCodeSubmissionInput } from "@/ai/flows/grade-code-submission";
import { problems, updateLeaderboard } from "@/lib/mock-data";
import { revalidatePath } from "next/cache";

interface SubmissionPayload {
  problemId: string;
  language: string;
  code: string;
  teamName: string;
}

export async function handleCodeSubmission(payload: SubmissionPayload) {
  const problem = problems.find((p) => p.id === payload.problemId);

  if (!problem) {
    throw new Error("Problem not found");
  }

  const input: GradeCodeSubmissionInput = {
    code: payload.code,
    language: payload.language,
    testCases: problem.hiddenTestCases,
  };

  try {
    const result = await gradeCodeSubmission(input);

    // If the submission is correct, update the leaderboard
    if (result.score === 100 && problem.points) {
      // This is a client-side function, so we can't call it directly.
      // We will call it from the form submission component instead.
      // For a real app, this logic would live on the server and update a database.
    }
    
    return result;
  } catch (error) {
    console.error("Error in gradeCodeSubmission flow:", error);
    // Re-throw or handle as needed
    throw new Error("Failed to grade submission due to a server-side error.");
  }
}