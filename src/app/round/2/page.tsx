
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { round2Games } from "@/lib/round-2-games";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Round2HubPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  // For now, all games are playable. Add logic here for completion/locking.
  const isRoundComplete = false; 

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">Round 2: Mini-Game Challenges</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                This round consists of multiple mini-games. Choose a challenge to begin.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {round2Games.map((game) => {
                const isLocked = isRoundComplete; // Placeholder for future locking logic

                return (
                    <Card key={game.id} className={cn("flex flex-col transition-all hover:shadow-primary/20 hover:-translate-y-1", isLocked && "opacity-60 pointer-events-none")}>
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
                             {/* Future: Add completion status here */}
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full" disabled={isLocked}>
                                <Link href={game.href}>
                                    Start Game
                                    <ArrowRight className="ml-2 h-4 w-4"/>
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
