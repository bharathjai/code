
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import { problems, getSolvedProblems, getRemainingChances } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ban, CheckCircle, Terminal, Lock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type RoundStatus = 'Not Started' | 'In Progress' | 'Finished';

export default function Round4Page() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [remainingChances, setRemainingChances] = useState(5);
  const [roundStatus, setRoundStatus] = useState<RoundStatus>('Not Started');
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
      setRemainingChances(getRemainingChances(user.teamName));
    }
    if (isClient) {
      const getStatus = (): RoundStatus => {
        const stored = localStorage.getItem('borderland-rounds-status');
        if (stored) {
            const statuses = JSON.parse(stored);
            return statuses['round-4'] || 'Not Started';
        }
        return 'Not Started';
      };

      const handleStorageChange = () => {
          setRoundStatus(getStatus());
      };
      
      window.addEventListener('storage', handleStorageChange);
      handleStorageChange(); 

      return () => {
          window.removeEventListener('storage', handleStorageChange);
      };
    }
  }, [user, isClient]);

  if (isLoading || !user) {
    return (
        <div className="min-h-screen bg-background">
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

  const noChancesLeft = remainingChances <= 0;
  const roundIsActive = roundStatus === 'In Progress';

  if (!roundIsActive) {
      return (
          <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-grow container mx-auto p-4 md:p-8 flex items-center justify-center">
                   <Card className="max-w-md text-center">
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl">Round 4: Coding Problems</CardTitle>
                            <CardDescription>This round is not active yet.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-6">
                                Please wait for the admin to start this round.
                            </p>
                            <Lock className="h-12 w-12 text-primary mx-auto" />
                        </CardContent>
                        <CardFooter>
                            <Button onClick={() => router.push('/dashboard')} className="w-full">
                                Back to Dashboard
                            </Button>
                        </CardFooter>
                   </Card>
              </main>
          </div>
      )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">Round 4: Coding Problems</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Solve these classic DSA problems to prove your mastery. You have a limited number of attempts for this round.
            </p>
        </div>

        {noChancesLeft && (
            <Card className="mb-8 border-destructive bg-destructive/10 max-w-2xl mx-auto">
                <CardHeader className="flex-row items-center gap-4">
                    <Ban className="w-8 h-8 text-destructive" />
                    <div>
                        <CardTitle className="text-destructive">No Attempts Left</CardTitle>
                        <CardDescription className="text-destructive/80">
                            Your team has used all of its attempts for the coding problems.
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}
        <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {problems.map((problem) => {
                const isSolved = solvedProblems.includes(problem.id);
                const isPlayable = roundIsActive && !isSolved && !noChancesLeft;
                return (
                    <Card key={problem.id} className={cn("flex flex-col transition-all", !isPlayable && "opacity-60")}>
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
                            <Button asChild className="w-full" disabled={!isPlayable}>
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
