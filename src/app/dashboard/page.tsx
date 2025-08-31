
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
import VideoBackground from "@/components/VideoBackground";

type RoundStatus = 'Not Started' | 'In Progress' | 'Finished';
type RoundsState = Record<string, RoundStatus>;

const getRoundsStatus = (): RoundsState => {
    if (typeof window === 'undefined') return {};
    const stored = localStorage.getItem('borderland-rounds-status');
    return stored ? JSON.parse(stored) : {};
};

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [remainingChances, setRemainingChances] = useState(5);
  const [roundsStatus, setRoundsStatus] = useState<RoundsState>({});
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
        setRoundsStatus(getRoundsStatus());
    };

    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); 

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, [user]);

  const handleContestDataChange = (newStatus: RoundsState) => {
    setRoundsStatus(newStatus);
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
    <>
    <VideoBackground />
    <div className="min-h-screen flex flex-col">
      {allProblemsSolved && <ConfettiCannon />}
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {terminated && <FocusModeTerminated />}
        <h1 className="font-headline text-3xl md:text-4xl font-bold mb-4">
          Welcome, {user.username}!
        </h1>
        <p className="text-muted-foreground mb-8">
            The clock is ticking. Choose a problem to begin. You have {remainingChances} chance{remainingChances !== 1 ? 's' : ''} left for Round 4.
        </p>

        {user.isAdmin && <AdminPanel onContestStart={handleContestDataChange} />}

        {/* The global countdown timer might be deprecated with per-round starts */}
        {/* <CountdownTimer /> */}

        <RoundsSection interactive={true} roundsStatus={roundsStatus} />
        
        {allProblemsSolved && (
            <Card className="mb-8 border-green-500 bg-green-500/10">
                 <CardHeader className="flex-row items-center gap-4">
                    <PartyPopper className="w-8 h-8 text-green-500" />
                    <div>
                        <CardTitle className="text-green-400">Congratulations!</CardTitle>
                        <CardDescription>
                            Your team has solved all the problems in Round 4!
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}

        {noChancesLeft && !allProblemsSolved && (
            <Card className="mb-8 border-destructive bg-destructive/10 max-w-5xl mx-auto">
                <CardHeader className="flex-row items-center gap-4">
                    <Ban className="w-8 h-8 text-destructive" />
                    <div>
                        <CardTitle className="text-destructive">No Attempts Left for Round 4</CardTitle>
                        <CardDescription>
                            Your team has used all of its attempts for the coding problems.
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}
      </main>
    </div>
    </>
  );
}
