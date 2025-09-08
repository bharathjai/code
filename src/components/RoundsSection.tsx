
"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, ArrowRight, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { getRound1CompletedTeams } from "@/lib/mcq-data";
import { isRound2Finished } from "@/lib/round-2-games";
import { isRound3Finished } from "@/lib/tree-game-data";
import { getSolvedProblems, problems } from "@/lib/mock-data";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { firestore } from "@/lib/firebase";

const roundsData = [
  {
    id: "round-1",
    title: "Round 1: MCQ Challenge",
    description: "A rapid-fire quiz testing core computer science and programming concepts.",
    icon: ClipboardList,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/1",
  },
  {
    id: "round-2",
    title: "Round 2: DSA Mini-Games",
    description: "Fun, interactive games designed around Data Structures & Algorithms.",
    icon: Gamepad2,
    glowColor: "hover:shadow-yellow-400/50",
    href: "/round/2",
  },
  {
    id: "round-3",
    title: "Round 3: Tree Puzzles",
    description: "Players must solve a series of tree-based puzzles, including BSTs and Heaps.",
    icon: GitFork,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/3",
  },
  {
    id: "round-4",
    title: "Round 4: DSA Problems",
    description: "The ultimate test: classic data structure and algorithm coding problems.",
    icon: Terminal,
    glowColor: "hover:shadow-blue-500/50",
    href: "/round/4",
  },
];

interface RoundsSectionProps {
    interactive?: boolean;
}

const useParticipantRoundStatus = () => {
    const { user } = useUser();
    const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (user) {
            const progressDocRef = doc(firestore, "progress", user.teamName);
            const unsubscribe = onSnapshot(progressDocRef, (doc) => {
                if (doc.exists()) {
                    const data = doc.data();
                    const r1Complete = data.round1Completed || false;
                    const r2Complete = data.round2Games ? Object.keys(data.round2Games).length >= 5 : false;
                    const r3Complete = data.round3Puzzles ? Object.keys(data.round3Puzzles).length >= 5 : false;
                    const r4Complete = data.solvedProblems ? Object.keys(data.solvedProblems).length >= problems.length : false;
                    
                    setCompletionStatus({
                        'round-1': r1Complete,
                        'round-2': r2Complete,
                        'round-3': r3Complete,
                        'round-4': r4Complete,
                    });
                }
            });
            return () => unsubscribe();
        }
    }, [user]);

    return completionStatus;
}


export default function RoundsSection({ interactive = false }: RoundsSectionProps) {
  const completionStatus = interactive ? useParticipantRoundStatus() : {};

  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4 md:px-8">
      <div className="text-center mb-12">
          <h2 id="gauntlet" className="text-4xl font-headline font-bold">
            The Gauntlet
          </h2>
          <p className="text-muted-foreground mt-2">Complete the rounds to prove your skills.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {roundsData.map((round) => {
          const participantFinished = completionStatus[round.id] || false;
          const isPlayable = !participantFinished;

          return (
            <Card
              key={round.id}
              className={cn(
                "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform flex flex-col",
                isPlayable && "hover:-translate-y-1 hover:shadow-xl",
                isPlayable && round.glowColor,
                !isPlayable && "opacity-60 cursor-not-allowed"
              )}
            >
                <CardHeader className="flex-row items-start gap-4">
                     <div className="bg-primary/10 rounded-lg p-3 border-2 border-primary/30 group-hover:border-primary transition-all duration-300">
                      <round.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-lg">{round.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm">{round.description}</p>
                </CardContent>
                <CardFooter className="bg-card/50 p-4">
                    {!interactive ? null :
                     participantFinished ? (
                      <Button variant="secondary" disabled className="w-full bg-green-500/10 border-green-500/20 text-green-400">
                        <CircleCheck className="mr-2 h-4 w-4" />
                        Finished
                      </Button>
                    ) : (
                      <Button asChild className="w-full font-bold">
                         <Link href={round.href}>
                            {round.href.startsWith("/round/4") ? "View Problems" : "Start Challenge"}
                            <ArrowRight className="ml-2 h-4 w-4"/>
                         </Link>
                      </Button>
                    )}
                </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
