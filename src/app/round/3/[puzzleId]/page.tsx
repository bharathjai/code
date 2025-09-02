
"use client";

import { useState, useEffect, DragEvent, useCallback } from "react";
import { useRouter, useParams, notFound } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { 
    treeGameChallenges, 
    TreeNode, 
    TreeGameData,
    startRound3Timer,
    getRound3TimeLeft,
    addRound3Score,
    markPuzzleAsCompleted,
    isRound3Finished,
    getRound3TotalScore
} from "@/lib/tree-game-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock, ArrowRight, GitBranch, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function TreeGameInstancePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  
  const puzzleId = params.puzzleId as string;
  const challenge = treeGameChallenges.find(c => c.id === puzzleId);

  const [gameState, setGameState] = useState<{nodes: Record<string, TreeNode>, options: number[]}>();
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isTimeUp, setIsTimeUp] = useState(false);
  
  // Initialize state on mount
  useEffect(() => {
    if (challenge) {
      setGameState({
        nodes: JSON.parse(JSON.stringify(challenge.nodes)), // Deep copy
        options: [...challenge.options].sort(() => Math.random() - 0.5)
      });
    }
  }, [challenge]);

  // User and timer management
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else if (user) {
      startRound3Timer(user.teamName);
      const timer = setInterval(() => {
        const remaining = getRound3TimeLeft(user.teamName);
        setTimeLeft(remaining);
        if (remaining <= 0) {
          clearInterval(timer);
          setIsTimeUp(true);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [user, isLoading, router]);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, value: number) => {
    e.dataTransfer.setData("text/plain", value.toString());
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, nodeId: string) => {
    e.preventDefault();
    if (!gameState) return;
    const droppedValue = parseInt(e.dataTransfer.getData("text/plain"), 10);
    const targetNode = gameState.nodes[nodeId];

    if (targetNode.isLocked || targetNode.value !== null) return;
    
    const isUsed = Object.values(gameState.nodes).some(n => n.value === droppedValue);
    if(isUsed) return;


    setGameState(prev => {
        if (!prev) return prev;
        return {
            ...prev,
            nodes: {
                ...prev.nodes,
                [nodeId]: { ...prev.nodes[nodeId], value: droppedValue }
            },
            options: prev.options.filter(opt => opt !== droppedValue)
        }
    });
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleResetNode = (nodeId: string) => {
    if (!gameState) return;
    const nodeToReset = gameState.nodes[nodeId];
    if (!nodeToReset || nodeToReset.isLocked || nodeToReset.value === null) return;

    const value = nodeToReset.value as number;
    setGameState(prev => {
      if (!prev) return;
      return {
        ...prev,
        options: [...prev.options, value],
        nodes: {
            ...prev.nodes,
            [nodeId]: { ...prev.nodes[nodeId], value: null }
        }
      }
    });
  };

  const checkCurrentTree = useCallback(() => {
    if (!challenge || !gameState || !user) return;

    let correctCount = 0;
    const solution = challenge.solution;
    const unlockableNodesCount = Object.keys(solution).length;

    Object.keys(solution).forEach(nodeId => {
      if (gameState.nodes[nodeId]?.value === solution[nodeId]) {
        correctCount++;
      }
    });

    const scoreForThisTree = Math.round((correctCount / unlockableNodesCount) * 100);
    const pointsAwarded = Math.round((scoreForThisTree / 100) * challenge.points);
    
    addRound3Score(user.teamName, pointsAwarded);
    markPuzzleAsCompleted(user.teamName, challenge.id);

    toast({
        title: `Puzzle Complete!`,
        description: `You scored ${scoreForThisTree}% and earned ${pointsAwarded} points.`,
    });

    if (isRound3Finished(user.teamName)) {
        const totalScore = getRound3TotalScore(user.teamName);
        updateLeaderboard(user.teamName, totalScore);
        toast({
            title: "Congratulations!",
            description: `You finished Round 3 with a total of ${totalScore} points!`,
            className: "bg-green-600 text-white"
        });
    }

    router.push('/round/3');

  }, [challenge, gameState, user, toast, router]);

  const renderNode = (nodeId: string, gridPos: { row: number, col: number }) => {
    if (!gameState) return null;
    const node = gameState.nodes[nodeId];
    if (!node) return null;
  
    return (
      <div
        key={node.id}
        style={{
          gridRowStart: gridPos.row,
          gridColumnStart: gridPos.col,
          gridColumnEnd: gridPos.col + 2, // Span 2 columns for centering
        }}
        className="relative flex justify-center items-center flex-col"
      >
        <div
          id={node.id}
          onDrop={(e) => handleDrop(e, node.id)}
          onDragOver={handleDragOver}
          onClick={() => handleResetNode(node.id)}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center text-md font-bold shadow-md border-2 transition-all z-10",
            node.isLocked
              ? "bg-muted text-muted-foreground border-muted-foreground/50"
              : "cursor-pointer",
            node.value !== null
              ? "bg-primary/20 border-primary"
              : "bg-card border-dashed border-muted-foreground hover:border-primary hover:bg-primary/10"
          )}
        >
          {node.value}
        </div>
      </div>
    );
  };
  
  if (!challenge) {
    notFound();
  }

  if (isLoading || !user || !gameState) {
    return <div>Loading...</div>
  }
  
  const allNodesPlaced = gameState.options.length === 0;
  
  const totalColumns = Math.pow(2, challenge.levels.length -1) * 2;


  return (
    <div className="min-h-screen flex flex-col">
      <Header />

       <AlertDialog open={isTimeUp}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="text-destructive" />
                    Round Over!
                </AlertDialogTitle>
                <AlertDialogDescription>
                    The time limit for Round 3 has been reached. Your progress has been saved.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogAction onClick={() => router.push('/dashboard')}>
                    Return to Dashboard
                </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <Card className="w-full max-w-6xl">
          <CardHeader>
             <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="font-headline text-3xl">Puzzle: {challenge.type}</CardTitle>
                    <CardDescription>Drag numbers into the empty nodes to satisfy the condition.</CardDescription>
                </div>
                 <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md shrink-0">
                    <Clock className="h-5 w-5" />
                    <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg mb-6 text-center">
                <h3 className="font-bold text-lg text-primary flex items-center justify-center gap-2">
                    <GitBranch className="h-5 w-5"/>
                    Current Objective
                </h3>
                <p className="text-muted-foreground">{challenge.instructions}</p>
            </div>

            <div className="relative mb-8 overflow-x-auto pb-4">
                <div 
                    className="grid gap-y-12"
                    style={{
                        gridTemplateColumns: `repeat(${totalColumns}, 1fr)`,
                    }}
                >
                    {challenge.levels.map((level) =>
                        level.map((nodeId) => {
                            const nodesInLevel = level.length;
                            const spacing = totalColumns / nodesInLevel;
                            const col = Math.floor(spacing / 2 + level.indexOf(nodeId) * spacing);
                            return renderNode(nodeId, { row: challenge.levels.indexOf(level) + 1, col });
                        })
                    )}
                </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg min-h-[100px]">
              <h3 className="font-semibold mb-4 text-center text-muted-foreground">Available Numbers</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {gameState.options.map(value => (
                  <div
                    key={value}
                    draggable
                    onDragStart={(e) => handleDragStart(e, value)}
                    className="w-14 h-14 rounded-full flex items-center justify-center text-md font-bold shadow-md border-2 bg-background border-dashed border-accent cursor-grab active:cursor-grabbing transition-transform hover:scale-110"
                  >
                    {value}
                  </div>
                ))}
                {gameState.options.length === 0 && (
                    <div className="text-center text-muted-foreground flex flex-col items-center gap-2">
                        <p>All numbers have been placed!</p>
                    </div>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center pt-6">
            <Button onClick={checkCurrentTree} disabled={!allNodesPlaced} className="bg-green-600 hover:bg-green-700 text-lg font-bold px-8 py-6">
                Submit Puzzle
                <ArrowRight className="ml-2 h-5 w-5"/>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
