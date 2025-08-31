
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, Lock, ArrowRight, CirclePlay, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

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

export default function RoundsSection({ interactive = false, roundsStatus = {} }: RoundsSectionProps) {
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
          const status = roundsStatus[round.id] || 'Not Started';
          const isPlayable = interactive && status === 'In Progress';
          const isFinished = status === 'Finished';
          const isLocked = !isPlayable;

          return (
            <Card
              key={index}
              className={cn(
                "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform flex flex-col",
                isPlayable && "hover:-translate-y-1 hover:shadow-xl",
                isPlayable && round.glowColor,
                isLocked && "opacity-70"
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
                     isFinished ? (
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
