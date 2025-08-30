import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, Lock } from "lucide-react";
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
    title: "Round 3: Connect the Trees",
    description: "Players must connect tree nodes correctly based on the given problem statement.",
    icon: GitFork,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/3",
    disabled: false,
  },
  {
    title: "Round 4: DSA Coding Arena",
    description: "Solve real-world style DSA problems similar to platforms like LeetCode.",
    icon: Terminal,
    glowColor: "hover:shadow-yellow-400/50",
    href: "/dashboard#coding-arena",
    disabled: false, 
  },
];

interface RoundsSectionProps {
    interactive?: boolean;
    contestStarted?: boolean;
}

export default function RoundsSection({ interactive = false, contestStarted = false }: RoundsSectionProps) {
  return (
    <div className="w-full max-w-4xl mx-auto py-16 px-4 md:px-8">
      <div className="text-center mb-12">
          <h2 id="gauntlet" className="text-4xl font-headline font-bold">
            The Gauntlet
          </h2>
          <p className="text-muted-foreground mt-2">Complete the rounds to prove your skills.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {roundsData.map((round, index) => {
          const isPlayable = interactive && !round.disabled && contestStarted;

          return (
            <Card
              key={index}
              className={cn(
                "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform flex flex-col",
                isPlayable && "hover:-translate-y-2 hover:shadow-2xl",
                isPlayable && round.glowColor,
                !isPlayable && "opacity-70"
              )}
            >
                <CardHeader className="flex-row items-center gap-4">
                     <div className="bg-primary/10 rounded-full p-3 border-2 border-primary/30 group-hover:border-primary transition-all duration-300">
                      <round.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">{round.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{round.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                     {interactive && !isPlayable && (
                      <Button variant="secondary" disabled className="w-full">
                        <Lock className="mr-2 h-4 w-4" />
                        {contestStarted ? 'Locked' : 'Contest Not Started'}
                      </Button>
                    )}
                    {isPlayable && round.title !== "Round 4: DSA Coding Arena" && (
                        <Button asChild className="w-full font-bold">
                            <Link href={round.href}>Start Challenge</Link>
                        </Button>
                    )}
                    {isPlayable && round.title === "Round 4: DSA Coding Arena" && (
                      <Button asChild variant="outline" className="w-full">
                         <Link href={round.href}>View Problems</Link>
                      </Button>
                    )}
                </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
