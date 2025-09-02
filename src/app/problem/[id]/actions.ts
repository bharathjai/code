
"use server";

// This file is kept for structure, but the AI flow has been removed.
// The submission logic is now handled client-side with a mock result.

export async function handleCodeSubmission(payload: any) {
  // This function is no longer used but is kept to prevent build errors
  // if it's imported elsewhere unexpectedly.
  console.log("handleCodeSubmission called, but AI grading is disabled.");
  
  // Return a mock success response.
  return {
    score: 100,
    feedback: "This is a mock response. AI grading is disabled.",
  };
}
