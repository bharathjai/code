"use client";

import { useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems } from "@/lib/mock-data";

import Header from "@/components/Header";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CodeSubmissionForm from "./CodeSubmissionForm";
import { Terminal } from "lucide-react";

export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();

  const problem = problems.find((p) => p.id === params.id);

  useEffect(() => {
    if (!isLoading && !user) {
      // Using router.push in a client component is fine
      // but we need to import useRouter from next/navigation
      const { useRouter } = require("next/navigation");
      const router = useRouter();
      router.push("/");
    }
  }, [user, isLoading]);

  if (!problem) {
    notFound();
  }

  if (isLoading || !user) {
    return (
        <div className="min-h-screen bg-background">
            <Skeleton className="h-14 w-full" />
            <div className="container mx-auto p-4 grid md:grid-cols-2 gap-8 mt-8">
                <Skeleton className="h-96 w-full" />
                <Skeleton className="h-96 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h1 className="font-headline text-3xl font-bold mb-2">{problem.title}</h1>
        <p className="text-muted-foreground mb-8">Problem ID: {problem.id}</p>

        <div className="grid md:grid-cols-5 md:gap-12">
          {/* Left side: Problem Description */}
          <div className="prose prose-invert max-w-none mb-8 md:mb-0 md:col-span-2">
            <Accordion type="multiple" defaultValue={['statement', 'samples']} className="w-full">
              <AccordionItem value="statement">
                <AccordionTrigger className="font-headline text-lg">Problem Statement</AccordionTrigger>
                <AccordionContent className="text-muted-foreground whitespace-pre-wrap">
                  {problem.statement}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="format">
                <AccordionTrigger className="font-headline text-lg">Input/Output Format</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <h4 className="font-semibold text-foreground mb-1">Input Format</h4>
                  <p className="mb-4">{problem.inputFormat}</p>
                  <h4 className="font-semibold text-foreground mb-1">Output Format</h4>
                  <p>{problem.outputFormat}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="samples">
                <AccordionTrigger className="font-headline text-lg">Sample Cases</AccordionTrigger>
                <AccordionContent>
                  {problem.sampleCases.map((sample, index) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <h4 className="font-semibold text-foreground mb-1">Sample {index + 1}</h4>
                      <pre className="bg-muted p-3 rounded-md font-code text-sm">
                        <code className="block text-foreground/80"><span className="font-bold">Input:</span> {sample.input}</code>
                        <code className="block text-foreground/80"><span className="font-bold">Output:</span> {sample.output}</code>
                        {sample.explanation && <code className="block mt-2 text-foreground/60"><span className="font-bold">Explanation:</span> {sample.explanation}</code>}
                      </pre>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Right side: Code Editor */}
          <div className="md:col-span-3">
            <CodeSubmissionForm problemId={problem.id} />
          </div>
        </div>
      </main>
    </div>
  );
}
