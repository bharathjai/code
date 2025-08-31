
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import CountdownTimer from "@/components/CountdownTimer";
import AdminPanel from "@/components/AdminPanel";
import { problems, getSolvedProblems, getRemainingChances } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ban, CheckCircle, PartyPopper, Terminal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import FocusModeTerminated from "./FocusModeTerminated";
import ConfettiCannon from "@/components/ConfettiCannon";
import RoundsSection from "@/components/RoundsSection";

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [remainingChances, setRemainingChances] = useState(5);
  const [contestStarted, setContestStarted] = useState(false);
  const [allProblemsSolved, setAllProblemsSolved] = useState(false);

  const terminated = searchParams.get('terminated') === 'true';

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);
  
  useEffect(() => {
    if (user) {
      const solved = getSolvedProblems(user.teamName);
      setSolvedProblems(solved);
      setRemainingChances(getRemainingChances(user.teamName));
      if (solved.length > 0 && solved.length === problems.length) {
          setAllProblemsSolved(true);
      }
    }
    const handleStorageChange = () => {
        const endTime = localStorage.getItem('contestEndTime');
        setContestStarted(!!endTime);
    };

    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); 

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, [user]);

  const handleContestStart = () => {
    setContestStarted(true);
  }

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

  const noChancesLeft = remainingChances <= 0;

  return (
    <div className="min-h-screen flex flex-col">
      {allProblemsSolved && <ConfettiCannon />}
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {terminated && <FocusModeTerminated />}
        <h1 className="font-headline text-3xl md:text-4xl font-bold mb-4">
          Welcome, {user.username}!
        </h1>
        <p className="text-muted-foreground mb-8">
            The clock is ticking. Choose a problem to begin. You have {remainingChances} chance{remainingChances !== 1 ? 's' : ''} left.
        </p>

        {user.isAdmin && <AdminPanel onContestStart={handleContestStart} />}

        <CountdownTimer />

        <RoundsSection interactive={true} contestStarted={contestStarted} />
        
        {allProblemsSolved && (
            <Card className="mb-8 border-green-500 bg-green-500/10">
                 <CardHeader className="flex-row items-center gap-4">
                    <PartyPopper className="w-8 h-8 text-green-500" />
                    <div>
                        <CardTitle className="text-green-400">Congratulations!</CardTitle>
                        <CardDescription className="text-green-400/80">
                            Your team has solved all the problems!
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}

        <div id="coding-problems" className="w-full max-w-5xl mx-auto py-16 px-4 md:px-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-headline font-bold">
                    Round 4: Coding Problems
                </h2>
                <p className="text-muted-foreground mt-2">Solve these problems to prove your mastery.</p>
            </div>
            {noChancesLeft && (
                <Card className="mb-8 border-destructive bg-destructive/10">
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
             <div className="grid gap-6 md:grid-cols-2">
                {problems.map((problem) => {
                    const isSolved = solvedProblems.includes(problem.id);
                    const isPlayable = contestStarted && !isSolved && !noChancesLeft;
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
                                        {isSolved ? "View Problem" : "Solve Problem"}
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>

      </main>
    </div>
  );
}
