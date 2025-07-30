"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import CountdownTimer from "@/components/CountdownTimer";
import { problems, getSolvedProblems } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);
  
  useEffect(() => {
    if (user) {
      setSolvedProblems(getSolvedProblems(user.teamName));
    }
  }, [user]);

  if (isLoading || !user) {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto p-4 max-w-5xl">
                <Skeleton className="h-14 w-full mb-8" />
                <Skeleton className="h-32 w-full mb-8" />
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
      <main className="flex-grow container mx-auto p-4 md:p-8 max-w-5xl">
        <h1 className="font-headline text-3xl md:text-4xl font-bold mb-4">
          Welcome, {user.username}!
        </h1>
        <p className="text-muted-foreground mb-8">
            The clock is ticking. Choose a problem to begin.
        </p>

        <CountdownTimer />

        <h2 className="font-headline text-2xl font-bold mb-6">Problems</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {problems.map((problem) => {
            const isSolved = solvedProblems.includes(problem.id);
            return (
                <Card key={problem.id} className={cn("flex flex-col", isSolved && "filter blur-sm pointer-events-none")}>
                <CardHeader>
                    <CardTitle className="font-headline">{problem.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{problem.statement}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow"></CardContent>
                <CardFooter>
                    <Button asChild className="w-full" disabled={isSolved}>
                    <Link href={`/problem/${problem.id}`}>
                        Start <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    </Button>
                </CardFooter>
                </Card>
            )
        })}
        </div>
      </main>
    </div>
  );
}
