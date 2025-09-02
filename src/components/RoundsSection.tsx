
"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, Lock, ArrowRight, CirclePlay, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { getRound1CompletedTeams } from "@/lib/mcq-data";
import { isRound2Finished } from "@/lib/round-2-games";
import { isRound3Finished } from "@/lib/tree-game-data";
import { getSolvedProblems, problems } from "@/lib/mock-data";
import { useEffect, useState } from "react";

type RoundStatus = 'Not Started' | 'In Progress' | 'Finished';
type RoundsState = Record<string, RoundStatus>;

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
    title: "Round 2: DSA Mini-Game",
    description: "A fun, interactive game designed around Data Structures & Algorithms.",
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
    roundsStatus?: RoundsState;
}

const ParticipantRoundStatus = () => {
    const { user } = useUser();
    const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (user && isClient) {
            const r1Complete = getRound1CompletedTeams().includes(user.teamName);
            const r2Complete = isRound2Finished(user.teamName);
            const r3Complete = isRound3Finished(user.teamName);
            const r4Complete = getSolvedProblems(user.teamName).length === problems.length;

            setCompletionStatus({
                'round-1': r1Complete,
                'round-2': r2Complete,
                'round-3': r3Complete,
                'round-4': r4Complete,
            });
        }
    }, [user, isClient]);

    return completionStatus;
}


export default function RoundsSection({ interactive = false, roundsStatus: initialRoundsStatus = {} }: RoundsSectionProps) {
  const completionStatus = interactive ? ParticipantRoundStatus() : {};
  const [roundsStatus, setRoundsStatus] = useState<RoundsState>(initialRoundsStatus);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (interactive) {
        const getStatus = () => {
            const stored = localStorage.getItem('borderland-rounds-status');
            if (stored) {
                setRoundsStatus(JSON.parse(stored));
            } else {
                 const defaultStatus: RoundsState = {};
                 roundsData.forEach(r => defaultStatus[r.id] = 'Not Started');
                 setRoundsStatus(defaultStatus);
            }
        }
        
        getStatus();
        window.addEventListener('storage', getStatus);
        return () => window.removeEventListener('storage', getStatus);
    } else {
        setRoundsStatus(initialRoundsStatus);
    }
  }, [interactive, initialRoundsStatus]);


  if (!isClient) {
    return null; // Render nothing on the server to avoid hydration mismatch
  }


  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4 md:px-8">
      <div className="text-center mb-12">
          <h2 id="gauntlet" className="text-4xl font-headline font-bold">
            The Gauntlet
          </h2>
          <p className="text-muted-foreground mt-2">Complete the rounds to prove your skills.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {roundsData.map((round, index) => {
          const adminStatus = roundsStatus[round.id] || 'Not Started';
          const participantFinished = completionStatus[round.id] || false;
          
          const isPlayable = interactive && adminStatus === 'In Progress' && !participantFinished;
          const isAdminFinished = adminStatus === 'Finished';
          const cardIsFinished = isAdminFinished || participantFinished;

          return (
            <Card
              key={index}
              className={cn(
                "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform flex flex-col",
                isPlayable && "hover:-translate-y-1 hover:shadow-xl",
                isPlayable && round.glowColor,
                adminStatus === 'Not Started' && 'blur-sm opacity-50 cursor-not-allowed',
                cardIsFinished && !isPlayable && "opacity-70"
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
                     cardIsFinished ? (
                      <Button variant="secondary" disabled className="w-full bg-green-500/10 border-green-500/20 text-green-400">
                        <CircleCheck className="mr-2 h-4 w-4" />
                        Finished
                      </Button>
                    ) : isPlayable ? (
                      <Button asChild className="w-full font-bold">
                         <Link href={round.href}>
                            {round.href.startsWith("/round/4") ? "View Problems" : "Start Challenge"}
                            <ArrowRight className="ml-2 h-4 w-4"/>
                         </Link>
                      </Button>
                    ) : (
                      <Button variant="secondary" disabled className="w-full">
                        <Lock className="mr-2 h-4 w-4" />
                        Not Started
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
