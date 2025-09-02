
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { round2Games, isRound2Finished, getRound2CompletedGames } from "@/lib/round-2-games";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Round2HubPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [completedGames, setCompletedGames] = useState<string[]>([]);
  const [roundComplete, setRoundComplete] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isLoading && !user) {
        router.push('/');
        return;
    }
    if (user && isClient) {
        const completed = getRound2CompletedGames(user.teamName);
        setCompletedGames(completed);
        if (isRound2Finished(user.teamName)) {
            setRoundComplete(true);
        }
    }
  }, [user, isLoading, router, isClient]);

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">Round 2: Mini-Game Challenges</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                This round consists of multiple mini-games. Complete them all to maximize your score.
            </p>
        </div>

        {roundComplete && (
             <Card className="mb-8 border-green-500 bg-green-500/10 max-w-2xl mx-auto">
                 <CardHeader className="flex-row items-center gap-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                    <div>
                        <CardTitle className="text-green-400">Round 2 Complete!</CardTitle>
                        <CardDescription className="text-green-400/80">
                            You have completed all the mini-games.
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
                </CardContent>
            </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {round2Games.map((game) => {
                const isCompleted = completedGames.includes(game.id);
                const isLocked = roundComplete || isCompleted;

                return (
                    <Card key={game.id} className={cn("flex flex-col transition-all hover:shadow-primary/20 hover:-translate-y-1", isLocked && "opacity-60")}>
                        <CardHeader className="flex-row items-start gap-4">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <game.icon className="h-6 w-6 text-primary"/>
                            </div>
                            <div>
                                <CardTitle>{game.title}</CardTitle>
                                <CardDescription className="pt-2">{game.description}</CardDescription>
                            </div>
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
                            {isCompleted ? (
                                <Button className="w-full" disabled>
                                    <CheckCircle2 className="mr-2 h-4 w-4"/>
                                    Completed
                                </Button>
                            ) : (
                                <Button asChild className="w-full" disabled={roundComplete}>
                                    <Link href={game.href}>
                                        Start Game
                                        <ArrowRight className="ml-2 h-4 w-4"/>
                                    </Link>
                                </Button>
                            )}
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
      </main>
    </div>
  );
}
