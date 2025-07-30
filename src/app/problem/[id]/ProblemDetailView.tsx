"use client";

import { Badge } from "@/components/ui/badge";
import { Problem } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookText, ClipboardType, TestTube2 } from "lucide-react";

export function ProblemDetailView({ problem }: { problem: Problem }) {
  return (
    <div>
      <h1 className="font-headline text-2xl md:text-3xl font-bold mb-2">
        {problem.title}
      </h1>
      <div className="flex gap-2 mb-6">
        <Badge variant={problem.difficulty === "Easy" ? "secondary" : problem.difficulty === "Medium" ? "outline" : "destructive"}>
            {problem.difficulty}
        </Badge>
      </div>

      <Tabs defaultValue="description" className="w-full">
        <TabsList>
          <TabsTrigger value="description" className="gap-2">
            <BookText className="h-4 w-4" /> Description
          </TabsTrigger>
          <TabsTrigger value="format" className="gap-2">
            <ClipboardType className="h-4 w-4" /> I/O Format
          </TabsTrigger>
          <TabsTrigger value="samples" className="gap-2">
            <TestTube2 className="h-4 w-4" /> Samples
          </TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="prose prose-invert max-w-none mt-4">
          <p className="text-muted-foreground whitespace-pre-wrap">
            {problem.statement}
          </p>
        </TabsContent>
        <TabsContent value="format" className="prose prose-invert max-w-none mt-4 text-muted-foreground">
          <h4 className="font-semibold text-foreground mb-1">Input Format</h4>
          <p className="mb-4">{problem.inputFormat}</p>
          <h4 className="font-semibold text-foreground mb-1">Output Format</h4>
          <p>{problem.outputFormat}</p>
        </TabsContent>
        <TabsContent value="samples" className="mt-4">
          {problem.sampleCases.map((sample, index) => (
            <div key={index} className="mb-4 last:mb-0">
              <h4 className="font-semibold text-foreground mb-1">
                Sample {index + 1}
              </h4>
              <pre className="bg-muted p-3 rounded-md font-code text-sm">
                <code className="block text-foreground/80">
                  <span className="font-bold">Input:</span> {sample.input}
                </code>
                <code className="block text-foreground/80">
                  <span className="font-bold">Output:</span> {sample.output}
                </code>
                {sample.explanation && (
                  <code className="block mt-2 text-foreground/60">
                    <span className="font-bold">Explanation:</span>{" "}
                    {sample.explanation}
                  </code>
                )}
              </pre>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
