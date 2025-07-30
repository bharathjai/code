"use server";

import { gradeCodeSubmission, GradeCodeSubmissionInput } from "@/ai/flows/grade-code-submission";
import { problems } from "@/lib/mock-data";

interface SubmissionPayload {
  problemId: string;
  language: string;
  code: string;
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
    return result;
  } catch (error) {
    console.error("Error in gradeCodeSubmission flow:", error);
    // Re-throw or handle as needed
    throw new Error("Failed to grade submission due to a server-side error.");
  }
}
