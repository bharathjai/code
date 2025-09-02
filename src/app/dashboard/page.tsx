
"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import AdminPanel from "@/components/AdminPanel";
import { problems, getSolvedProblems } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PartyPopper } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/Header";
import VideoBackground from "@/components/VideoBackground";
import FocusModeTerminated from "./FocusModeTerminated";
import ConfettiCannon from "@/components/ConfettiCannon";
import RoundsSection from "@/components/RoundsSection";

type RoundStatus = 'Not Started' | 'In Progress' | 'Finished';
type RoundsState = Record<string, RoundStatus>;

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [roundsStatus, setRoundsStatus] = useState<RoundsState>({});
  const [allProblemsSolved, setAllProblemsSolved] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);
  
  useEffect(() => {
    if (user) {
      const solved = getSolvedProblems(user.teamName);
      setSolvedProblems(solved);
      if (solved.length > 0 && solved.length === problems.length) {
          setAllProblemsSolved(true);
      }
    }
  }, [user]);

  useEffect(() => {
    const getRoundsStatus = (): RoundsState => {
        const stored = localStorage.getItem('borderland-rounds-status');
        return stored ? JSON.parse(stored) : {};
    };

    // Set initial state once on mount
    setRoundsStatus(getRoundsStatus());

    const handleStorageChange = () => {
        setRoundsStatus(getRoundsStatus());
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleContestDataChange = (newStatus: RoundsState) => {
    setRoundsStatus(newStatus);
  }

  if (isLoading || !user) {
    return (
        <div className="min-h-screen bg-background">
            <VideoBackground />
            <Header />
            <div className="container mx-auto p-4 max-w-5xl pt-8">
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
    <>
      <VideoBackground />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8">
            <Suspense fallback={null}>
                <FocusModeTerminated />
            </Suspense>
            {allProblemsSolved && <ConfettiCannon />}
            <h1 className="font-headline text-3xl md:text-4xl font-bold mb-4">
            Welcome, {user.username}!
            </h1>
            <p className="text-muted-foreground mb-8">
                The clock is ticking. Choose a problem to begin.
            </p>

            {user.isAdmin && <AdminPanel onContestStart={handleContestDataChange} />}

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

        </main>
      </div>
    </>
  );
}
