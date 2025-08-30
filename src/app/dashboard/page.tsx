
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
import { ArrowRight, Ban, PartyPopper } from "lucide-react";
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

        <div className="max-w-4xl mx-auto w-full">
            <h2 id="coding-arena" className="font-headline text-3xl font-bold mt-16 mb-8 text-center">Coding Arena</h2>
            {noChancesLeft && !allProblemsSolved && (
                <Card className="mb-8 border-destructive bg-destructive/10">
                    <CardHeader className="flex-row items-center gap-4">
                        <Ban className="w-8 h-8 text-destructive" />
                        <div>
                            <CardTitle className="text-destructive">No Attempts Left</CardTitle>
                            <CardDescription className="text-destructive/80">
                                Your team has used all of its chances. You can no longer solve problems.
                            </CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            )}
            <div className="grid gap-6 md:grid-cols-2">
            {problems.map((problem) => {
                const isSolved = solvedProblems.includes(problem.id);
                const isDisabled = isSolved || noChancesLeft || !contestStarted;

                return (
                    <Card key={problem.id} className={cn("flex flex-col", (isSolved || allProblemsSolved) && "filter blur-sm pointer-events-none")}>
                    <CardHeader>
                        <CardTitle className="font-headline">{problem.title}</CardTitle>

                        <CardDescription className="line-clamp-2">{problem.statement}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow"></CardContent>
                    <CardFooter>
                        <Button asChild className="w-full" disabled={isDisabled}>
                        <Link href={`/problem/${problem.id}`}>
                            {isSolved ? 'Solved' : 'Start'}
                            {!isSolved && <ArrowRight className="ml-2 h-4 w-4" />}
                        </Link>
                        </Button>
                    </CardFooter>
                    </Card>
                )
            })}
            </div>
        </div>
      </main>
    </div>
  );
}
