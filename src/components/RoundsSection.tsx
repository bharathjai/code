
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ClipboardList, Gamepad2, GitFork, Terminal, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const roundsData = [
  {
    title: "Round 1: MCQ Challenge 📝",
    description: "A rapid-fire quiz testing core computer science and programming concepts.",
    icon: ClipboardList,
    glowColor: "hover:shadow-red-500/50",
    href: "/round/1",
    disabled: false,
  },
  {
    title: "Round 2: DSA Mini-Game 🎮",
    description: "A fun, interactive game designed around Data Structures & Algorithms.",
    icon: Gamepad2,
    glowColor: "hover:shadow-yellow-400/50",
    href: "#",
    disabled: true,
  },
  {
    title: "Round 3: Connect the Trees 🌳",
    description: "Players must connect tree nodes correctly based on the given problem statement.",
    icon: GitFork,
    glowColor: "hover:shadow-red-500/50",
    href: "#",
    disabled: true,
  },
  {
    title: "Round 4: DSA Coding Arena 💻",
    description: "Solve real-world style DSA problems similar to platforms like LeetCode.",
    icon: Terminal,
    glowColor: "hover:shadow-yellow-400/50",
    href: "/dashboard#coding-arena", // This can link to a section on the same page
    disabled: false, 
  },
];

interface RoundsSectionProps {
    interactive?: boolean;
    contestStarted?: boolean;
}

export default function RoundsSection({ interactive = false, contestStarted = false }: RoundsSectionProps) {
  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4">
      <h2 id="gauntlet" className="text-4xl font-headline font-bold text-center mb-12">
        The Gauntlet
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {roundsData.map((round, index) => {
          const isPlayable = interactive && !round.disabled && contestStarted;
          
          const CardContentWrapper = ({ children }: { children: React.ReactNode }) => {
            if (isPlayable) {
              return <Link href={round.href}>{children}</Link>;
            }
            return <div>{children}</div>;
          };

          return (
            <Card
                key={index}
                className={cn(
                    "bg-card/80 backdrop-blur-sm border-primary/20 rounded-xl overflow-hidden group transition-all duration-300 ease-in-out transform shadow-lg",
                    isPlayable && "hover:-translate-y-2 hover:scale-105 hover:shadow-2xl",
                    isPlayable && round.glowColor,
                    !isPlayable && "opacity-70 cursor-not-allowed"
                )}
            >
                <CardContentWrapper>
                    <CardHeader className="text-center p-6">
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4 border-2 border-primary/30 group-hover:border-primary transition-all duration-300">
                        <round.icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="font-headline text-xl">{round.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground px-6 pb-6">
                    <p>{round.description}</p>
                    {interactive && !isPlayable && (
                        <Button variant="secondary" disabled className="mt-4 w-full">
                            <Lock className="mr-2 h-4 w-4" />
                             {contestStarted ? 'Locked' : 'Contest Not Started'}
                        </Button>
                    )}
                     {isPlayable && round.title !== "Round 4: DSA Coding Arena 💻" && (
                        <Button className="mt-4 w-full">Start Challenge</Button>
                    )}
                     {isPlayable && round.title === "Round 4: DSA Coding Arena 💻" && (
                        <Button className="mt-4 w-full" variant="outline">View Problems</Button>
                    )}
                    </CardContent>
                </CardContentWrapper>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
