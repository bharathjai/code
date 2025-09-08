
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
export type RoundsState = Record<string, RoundStatus>;

const ROUND_IDS = ["round-1", "round-2", "round-3", "round-4"];
const ROUNDS_STATUS_KEY = 'borderland-rounds-status';

const createInitialState = (): RoundsState => {
    const initialState: RoundsState = {};
    ROUND_IDS.forEach(id => initialState[id] = 'Not Started');
    return initialState;
}

const getRoundsStatusFromStorage = (): RoundsState => {
    if (typeof window === 'undefined') return createInitialState();
    const stored = localStorage.getItem(ROUNDS_STATUS_KEY);
    try {
        if (stored) {
            const parsed = JSON.parse(stored);
            // Basic validation to ensure it has the expected shape
            if (ROUND_IDS.every(id => id in parsed)) {
                return parsed;
            }
        }
    } catch (e) {
        console.error("Failed to parse rounds status from localStorage", e);
    }
    return createInitialState();
};


export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [allProblemsSolved, setAllProblemsSolved] = useState(false);
  
  // Lifted state for centralized round control, initialized from localStorage
  const [roundsStatus, setRoundsStatus] = useState<RoundsState>(getRoundsStatusFromStorage());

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

  // Effect to listen for changes from other tabs/windows (e.g., admin changes)
  useEffect(() => {
      const handleStorageChange = (event: StorageEvent) => {
          if (event.key === ROUNDS_STATUS_KEY) {
              setRoundsStatus(getRoundsStatusFromStorage());
          }
      };
      
      window.addEventListener('storage', handleStorageChange);
      
      // Set initial state on mount in case it has changed since initial load
      setRoundsStatus(getRoundsStatusFromStorage());

      return () => {
          window.removeEventListener('storage', handleStorageChange);
      };
  }, []);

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

            {user.isAdmin && (
                <AdminPanel 
                    rounds={roundsStatus} 
                    setRounds={setRoundsStatus}
                    createInitialState={createInitialState}
                />
            )}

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
