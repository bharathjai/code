import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, Lock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const roundsData = [
  {
    title: "Round 1: MCQ Challenge",
    description: "A rapid-fire quiz testing core computer science and programming concepts.",
    icon: ClipboardList,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/1",
    disabled: false,
  },
  {
    title: "Round 2: DSA Mini-Game",
    description: "A fun, interactive game designed around Data Structures & Algorithms.",
    icon: Gamepad2,
    glowColor: "hover:shadow-yellow-400/50",
    href: "/round/2",
    disabled: false,
  },
  {
    title: "Round 3: Tree Puzzles",
    description: "Players must solve a series of tree-based puzzles, including BSTs and Heaps.",
    icon: GitFork,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/3",
    disabled: false,
  },
  {
    title: "Round 4: DSA Problems",
    description: "The ultimate test: classic data structure and algorithm coding problems.",
    icon: Terminal,
    glowColor: "hover:shadow-blue-500/50",
    href: "/dashboard#coding-problems",
    disabled: false,
  },
];

interface RoundsSectionProps {
    interactive?: boolean;
    contestStarted?: boolean;
}

export default function RoundsSection({ interactive = false, contestStarted = false }: RoundsSectionProps) {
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
          const isPlayable = interactive && !round.disabled && contestStarted;

          return (
            <Card
              key={index}
              className={cn(
                "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform flex flex-col",
                isPlayable && "hover:-translate-y-1 hover:shadow-xl",
                isPlayable && round.glowColor,
                !isPlayable && "opacity-70"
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
                     {interactive && !isPlayable && (
                      <Button variant="secondary" disabled className="w-full">
                        <Lock className="mr-2 h-4 w-4" />
                        {contestStarted ? 'Locked' : 'Contest Not Started'}
                      </Button>
                    )}
                    {isPlayable && (
                      <Button asChild className="w-full font-bold">
                         <Link href={round.href}>
                            {round.href === "/dashboard#coding-problems" ? "View Problems" : "Start Challenge"}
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
