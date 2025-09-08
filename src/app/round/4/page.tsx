
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import { problems, getSolvedProblems } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Terminal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function Round4Page() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user && isClient) {
      setSolvedProblems(getSolvedProblems(user.teamName));
    }
  }, [user, isClient]);

  if (isLoading || !user) {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <div className="container mx-auto p-4 max-w-5xl">
                <Skeleton className="h-24 w-full mb-8" />
                <div className="grid gap-6 md:grid-cols-2">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">Round 4: Coding Problems</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Solve these classic DSA problems to prove your mastery.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {problems.map((problem) => {
                const isSolved = solvedProblems.includes(problem.id);
                return (
                    <Card key={problem.id} className={cn("flex flex-col transition-all", isSolved && "opacity-60")}>
                        <CardHeader>
                            <CardTitle>{problem.title}</CardTitle>
                            <CardDescription>{problem.difficulty} - {problem.points} Points</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            {isSolved && (
                                <div className="flex items-center gap-2 text-green-500 text-sm font-semibold">
                                    <CheckCircle className="h-5 w-5" />
                                    <span>Solved</span>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full" disabled={isSolved}>
                                <Link href={`/problem/${problem.id}`}>
                                    <Terminal className="mr-2 h-4 w-4" />
                                    {isSolved ? "Solved" : "Solve Problem"}
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
      </main>
    </div>
  );
}
