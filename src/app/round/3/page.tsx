
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { treeGameChallenges, getCompletedPuzzles, isRound3Finished } from "@/lib/tree-game-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, GitBranch, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TreeGameHubPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [completedPuzzles, setCompletedPuzzles] = useState<string[]>([]);
  const [isRoundComplete, setIsRoundComplete] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else if (user) {
      const fetchStatus = async () => {
        const completed = await getCompletedPuzzles(user.teamName);
        setCompletedPuzzles(completed);
        setIsRoundComplete(await isRound3Finished(user.teamName));
      }
      fetchStatus();
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">Round 3: Tree Puzzles</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                This round consists of multiple tree-based challenges. Complete them all to maximize your score. You have 30 minutes for the entire round.
            </p>
        </div>

        {isRoundComplete && (
            <Card className="mb-8 border-green-500 bg-green-500/10 max-w-2xl mx-auto">
                 <CardHeader className="flex-row items-center gap-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                    <div>
                        <CardTitle className="text-green-400">Round 3 Complete!</CardTitle>
                        <CardDescription className="text-green-400/80">
                            You have completed all the tree puzzles.
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
                </CardContent>
            </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {treeGameChallenges.map((challenge, index) => {
                const isCompleted = completedPuzzles.includes(challenge.id);
                const isLocked = isRoundComplete;

                return (
                    <Card key={challenge.id} className={cn("flex flex-col transition-all", (isLocked || isCompleted) && "opacity-60")}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <GitBranch className="h-6 w-6 text-primary"/>
                                Puzzle {index + 1}: {challenge.type}
                            </CardTitle>
                            <CardDescription>{challenge.instructions}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             {isCompleted && (
                                <div className="flex items-center gap-2 text-green-500 text-sm font-semibold">
                                    <CheckCircle2 className="h-5 w-5" />
                                    <span>Completed</span>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full" disabled={isLocked || isCompleted}>
                                <Link href={`/round/3/${challenge.id}`}>
                                    {isCompleted ? "Completed" : "Start Puzzle"}
                                    {!isCompleted && <ArrowRight className="ml-2 h-4 w-4"/>}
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
