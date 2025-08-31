
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { puzzles, Puzzle } from "@/lib/logic-puzzler-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock, BrainCircuit, Check, X, Shuffle } from "lucide-react";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { cn } from "@/lib/utils";
import { markRound2GameAsCompleted } from "@/lib/round-2-games";

const ROUND_TIME_LIMIT_SECONDS = 600; // 10 minutes
const ItemType = 'CODE_LINE';

interface DraggableLineProps {
  line: string;
  index: number;
  moveLine: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableLine = ({ line, index, moveLine }: DraggableLineProps) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [, drop] = useDrop({
    accept: ItemType,
    hover(item: { index: number }) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      moveLine(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div ref={ref} className={cn("p-2 bg-background border rounded-md cursor-move font-mono", isDragging && "opacity-50")}>
      {line}
    </div>
  );
};

export default function LogicPuzzlerPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [currentPuzzles, setCurrentPuzzles] = useState<Puzzle[]>([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else {
      const shuffled = [...puzzles].sort(() => Math.random() - 0.5);
      setCurrentPuzzles(shuffled);
      setLines(shuffled[0].shuffled);
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (currentPuzzles.length > 0) {
      setLines(currentPuzzles[currentPuzzleIndex].shuffled);
      setIsCorrect(null);
    }
  }, [currentPuzzleIndex, currentPuzzles]);

  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  const moveLine = (dragIndex: number, hoverIndex: number) => {
    setLines((prevLines) => {
      const newLines = [...prevLines];
      const [draggedLine] = newLines.splice(dragIndex, 1);
      newLines.splice(hoverIndex, 0, draggedLine);
      return newLines;
    });
  };

  const checkAnswer = () => {
    const currentPuzzle = currentPuzzles[currentPuzzleIndex];
    const correct = JSON.stringify(lines) === JSON.stringify(currentPuzzle.correct);
    setIsCorrect(correct);
    if (correct) {
        setCorrectAnswers(c => c + 1);
    }
    
    setTimeout(() => {
        if (currentPuzzleIndex < currentPuzzles.length - 1) {
            setCurrentPuzzleIndex(i => i + 1);
        } else {
            finishGame();
        }
    }, 1500);
  };
  
  const finishGame = () => {
    if (isFinished) return;

    const finalScore = Math.round((correctAnswers / currentPuzzles.length) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
        const pointsAwarded = Math.round(finalScore * 0.7);
        updateLeaderboard(user.teamName, pointsAwarded);
        markRound2GameAsCompleted(user.teamName, "logic-puzzler");
        toast({
            title: "Logic Puzzler Complete!",
            description: `You scored ${finalScore}%. ${pointsAwarded} points awarded.`,
        });
    }
  };

  if (isLoading || !user || currentPuzzles.length === 0) return <div>Loading...</div>;

  const currentPuzzle = currentPuzzles[currentPuzzleIndex];

  if (isFinished) {
    return (
      <div className="min-h-screen flex flex-col">
        {score === 100 && <ConfettiCannon />}
        <Header />
        <main className="flex-grow flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary rounded-full p-4 w-fit mb-4"><Award className="h-10 w-10 text-primary-foreground" /></div>
                    <CardTitle className="font-headline text-3xl">Game Over!</CardTitle>
                    <CardDescription>Here are your results for the Logic Puzzler.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                    <p className="text-muted-foreground">You correctly solved {correctAnswers} out of {currentPuzzles.length} puzzles.</p>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => router.push('/round/2')} className="w-full">Back to Round 2 Hub</Button>
                </CardFooter>
            </Card>
        </main>
      </div>
    )
  }

  return (
    <DndProvider backend={HTML5Backend}>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex justify-center items-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                    <div>
                        <CardTitle className="font-headline text-2xl">Logic Puzzler</CardTitle>
                        <CardDescription>Arrange the code to solve the puzzle.</CardDescription>
                    </div>
                </div>
              <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md">
                <Clock className="h-5 w-5" />
                <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
            <Progress value={((currentPuzzleIndex + 1) / currentPuzzles.length) * 100} />
          </CardHeader>
          <CardContent className="min-h-[350px]">
            <p className="text-center bg-muted p-3 rounded-md mb-4">{currentPuzzle.instruction}</p>
            <div className="space-y-2">
                {lines.map((line, i) => (
                    <DraggableLine key={i} index={i} line={line} moveLine={moveLine} />
                ))}
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button onClick={checkAnswer} disabled={isCorrect !== null} className="w-full">
                Check My Logic
            </Button>
            {isCorrect !== null && (
                <div className={`p-3 rounded-md w-full flex items-center justify-center gap-2 text-lg font-semibold ${isCorrect ? 'bg-green-500/20 text-green-500' : 'bg-destructive/20 text-destructive'}`}>
                    {isCorrect ? <Check/> : <X/>}
                    {isCorrect ? 'Correct! Next puzzle...' : 'Incorrect. Try again!'}
                </div>
             )}
          </CardFooter>
        </Card>
      </main>
    </div>
    </DndProvider>
  );
}
