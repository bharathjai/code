
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { handleCodeSubmission } from "./actions";
import type { GradeCodeSubmissionOutput } from "@/ai/flows/grade-code-submission";
import { Loader2, Send, ServerCrash, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/context/UserContext";
import { problems, updateLeaderboard, markProblemAsSolved } from "@/lib/mock-data";

const submissionSchema = z.object({
  language: z.enum(["python", "cpp", "java"]),
  code: z.string().min(10, {
    message: "Code must be at least 10 characters.",
  }),
});

type SubmissionResult = GradeCodeSubmissionOutput & { error?: string };

export default function CodeSubmissionForm({ problemId }: { problemId: string }) {
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof submissionSchema>>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      language: "python",
      code: "",
    },
  });

  async function onSubmit(values: z.infer<typeof submissionSchema>) {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Not Authenticated",
            description: "You must be logged in to submit a solution.",
        });
        return;
    }

    setIsSubmitting(true);
    setResult(null);
    try {
      const submissionResult = await handleCodeSubmission({ ...values, problemId, teamName: user.teamName });
      

      if (submissionResult.score === 100) {
        const problem = problems.find(p => p.id === problemId);
        if (problem?.points) {
            updateLeaderboard(user.teamName, problem.points);
            markProblemAsSolved(user.teamName, problem.id);
        }
        toast({
            title: "Success!",
            description: "You've successfully completed the problem.",
            className: "bg-green-500 text-white",
        });
        router.push("/dashboard");
      } else {
        setResult(submissionResult);
      }

    } catch (error) {
      console.error(error);
      setResult({ score: 0, feedback: "An unexpected error occurred.", error: "Failed to grade submission." });
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not connect to the grading service. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const getResultCard = () => {
    if (!result) return null;

    const isError = !!result.error;
    const isSuccess = result.score === 100;

    return (
        <Card className={`mt-6 ${isError ? 'border-destructive' : isSuccess ? 'border-green-500' : 'border-yellow-500'}`}>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    {isError ? <ServerCrash className="h-6 w-6 text-destructive" /> : isSuccess ? <CheckCircle2 className="h-6 w-6 text-green-500"/> : <ServerCrash className="h-6 w-6 text-yellow-500" />}
                    <span>{isError ? "Submission Error" : `Score: ${result.score}/100`}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{result.feedback}</p>
            </CardContent>
        </Card>
    );
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Submit Your Code</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Language</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="cpp">C++</SelectItem>
                        <SelectItem value="java">Java</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Code Editor</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write your code here..."
                        className="font-code min-h-[300px] lg:min-h-[400px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Grading...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit & Grade
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      {getResultCard()}
    </>
  );
}
