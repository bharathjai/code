
"use client";

import { useState, useEffect } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress";
import { handleCodeSubmission } from "./actions";
import type { GradeCodeSubmissionOutput } from "@/ai/flows/grade-code-submission";
import { Loader2, Send, ServerCrash, CheckCircle2, FileCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/context/UserContext";
import { problems, updateLeaderboard, markProblemAsSolved, Problem } from "@/lib/mock-data";

const submissionSchema = z.object({
  language: z.enum(["python", "cpp", "java"]),
  code: z.string().min(10, {
    message: "Code must be at least 10 characters.",
  }),
});

type SubmissionResult = GradeCodeSubmissionOutput & { error?: string };

export default function CodeSubmissionForm({ problem }: { problem: Problem }) {
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [currentTestCase, setCurrentTestCase] = useState(0);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof submissionSchema>>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      language: "python",
      code: "",
    },
  });

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSubmitting) {
      setCurrentTestCase(0);
      const totalTestCases = problem.hiddenTestCases.length;
      // Simulate running test cases one by one
      timer = setInterval(() => {
        setCurrentTestCase((prev) => {
          const next = prev + 1;
          if (next > totalTestCases) {
            clearInterval(timer);
            return totalTestCases;
          }
          return next;
        });
      }, 150); // Adjust speed of the counter here
    }
    return () => {
      clearInterval(timer);
    };
  }, [isSubmitting, problem.hiddenTestCases.length]);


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
      const submissionResult = await handleCodeSubmission({ ...values, problemId: problem.id, teamName: user.teamName });
      setResult(submissionResult);

      if (submissionResult.score === 100) {
        if (problem?.points) {
            updateLeaderboard(user.teamName, problem.points);
            markProblemAsSolved(user.teamName, problem.id);
        }
        toast({
            title: "Success!",
            description: "You've successfully completed the problem.",
            className: "bg-green-500 text-white",
        });
        setTimeout(() => router.push("/dashboard"), 1500);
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
    if (!result) return <p className="text-sm text-muted-foreground p-4">Submit your code to see the result.</p>;

    const isError = !!result.error;
    const isSuccess = result.score === 100;

    let Icon = ServerCrash;
    let title = "Test Result";
    let colorClass = 'text-yellow-500';

    if (isError) {
        Icon = ServerCrash;
        title = "Submission Error";
        colorClass = "text-destructive";
    } else if (isSuccess) {
        Icon = CheckCircle2;
        title = "Accepted";
        colorClass = "text-green-500";
    }

    return (
        <div className={`p-4 ${isError ? 'border-destructive' : isSuccess ? 'border-green-500' : 'border-yellow-500'}`}>
            <div className={`flex items-center gap-2 mb-4 font-semibold ${colorClass}`}>
                <Icon className="h-5 w-5" />
                <span>{title}</span>
                {!isError && <span className="font-mono text-sm">({result.score}/100)</span>}
            </div>
            <div className="bg-muted p-4 rounded-md">
                <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{result.feedback}</p>
            </div>
        </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-card">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-grow">
            <div className="p-2 border-b">
                 <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                    <FormItem className="w-fit">
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger className="w-[120px] h-8">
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
            </div>

            <div className="flex-grow">
                 <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                    <FormItem className="h-full">
                        <FormControl className="h-full">
                        <Textarea
                            placeholder="Write your code here..."
                            className="font-code h-full w-full resize-none border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
          
            <div className="border-t p-2 flex justify-end items-center gap-4">
                 <Button type="submit" className="h-9" disabled={isSubmitting}>
                    {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                    </>
                    ) : (
                    <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit
                    </>
                    )}
                </Button>
            </div>
        </form>
       </Form>

        <div className="border-t">
             <Tabs defaultValue="test-result" className="w-full">
                <TabsList className="px-2 bg-transparent border-b rounded-none justify-start w-full">
                    <TabsTrigger value="test-result" className="gap-2 text-sm">
                        <FileCheck className="h-4 w-4"/>
                        Test Result
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="test-result" className="mt-0">
                    {isSubmitting ? (
                        <div className="p-4 space-y-3">
                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground animate-pulse">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Running Test Cases...</span>
                            </div>
                            <div className="font-mono text-center text-lg font-bold text-primary">
                                {currentTestCase} / {problem.hiddenTestCases.length}
                            </div>
                            <Progress value={(currentTestCase / problem.hiddenTestCases.length) * 100} className="w-full h-2" />
                        </div>
                    ) : (
                        getResultCard()
                    )}
                </TabsContent>
            </Tabs>
        </div>
    </div>
  );
}
