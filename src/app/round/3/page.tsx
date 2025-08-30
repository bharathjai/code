
"use client";

import { useState, useEffect, DragEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { treeGameChallenges, TreeNode, TreeGameData } from "@/lib/tree-game-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock, ArrowDown, ArrowRight, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";


const ROUND_TIME_LIMIT_SECONDS = 1800; // 30 minutes

export default function TreeGamePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [currentGameState, setCurrentGameState] = useState<{nodes: Record<string, TreeNode>, options: number[]}>({nodes: {}, options: []});
  const [totalScore, setTotalScore] = useState(0);

  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else if (treeGameChallenges.length > 0) {
        const initialChallenge = treeGameChallenges[0];
        setCurrentGameState({
            nodes: JSON.parse(JSON.stringify(initialChallenge.nodes)), // Deep copy
            options: [...initialChallenge.options].sort(() => Math.random() - 0.5)
        });
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          finishGame();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  const currentChallenge = treeGameChallenges[currentChallengeIndex];

  const handleDragStart = (e: DragEvent<HTMLDivElement>, value: number) => {
    e.dataTransfer.setData("text/plain", value.toString());
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, nodeId: string) => {
    e.preventDefault();
    const droppedValue = parseInt(e.dataTransfer.getData("text/plain"), 10);
    const targetNode = currentGameState.nodes[nodeId];

    if (targetNode.isLocked || targetNode.value !== null) return;
    
    const isUsed = Object.values(currentGameState.nodes).some(n => n.value === droppedValue);
    if(isUsed) return;


    setCurrentGameState(prev => ({
        ...prev,
        nodes: {
            ...prev.nodes,
            [nodeId]: { ...prev.nodes[nodeId], value: droppedValue }
        },
        options: prev.options.filter(opt => opt !== droppedValue)
    }));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleResetNode = (nodeId: string) => {
    const nodeToReset = currentGameState.nodes[nodeId];
    if (!nodeToReset || nodeToReset.isLocked || nodeToReset.value === null) return;

    const value = nodeToReset.value as number;
    setCurrentGameState(prev => ({
        ...prev,
        options: [...prev.options, value],
        nodes: {
            ...prev.nodes,
            [nodeId]: { ...prev.nodes[nodeId], value: null }
        }
    }));
  };

  const checkCurrentTree = () => {
    let correctCount = 0;
    const solution = currentChallenge.solution;
    const unlockableNodes = Object.keys(solution).length;

    Object.keys(solution).forEach(nodeId => {
      if (currentGameState.nodes[nodeId].value === solution[nodeId]) {
        correctCount++;
      }
    });

    const scoreForThisTree = Math.round((correctCount / unlockableNodes) * 100);
    setTotalScore(prev => prev + scoreForThisTree);

    toast({
        title: `Challenge ${currentChallengeIndex + 1} Complete!`,
        description: `You scored ${scoreForThisTree}% on this puzzle.`,
    })

    if (currentChallengeIndex < treeGameChallenges.length - 1) {
      setCurrentChallengeIndex(prev => prev + 1);
      const nextChallenge = treeGameChallenges[currentChallengeIndex + 1];
      setCurrentGameState({
          nodes: JSON.parse(JSON.stringify(nextChallenge.nodes)), // Deep copy
          options: [...nextChallenge.options].sort(() => Math.random() - 0.5)
      });
    } else {
      finishGame(scoreForThisTree); // Pass the final tree's score to be included
    }
  };

  const finishGame = (lastTreeScore?: number) => {
    if(isFinished) return;
    setIsFinished(true);

    const finalAverageScore = Math.round((totalScore + (lastTreeScore || 0)) / treeGameChallenges.length);

    if (user?.teamName) {
      const pointsAwarded = Math.round(finalAverageScore * 0.6); // 60 points for a perfect score average
      updateLeaderboard(user.teamName, pointsAwarded);

      toast({
        title: "Tree Challenge Complete!",
        description: `Your average score was ${finalAverageScore}%. ${pointsAwarded} points awarded.`,
        className: "bg-primary text-primary-foreground",
      });
    }
  };

  const renderNode = (node: TreeNode | undefined) => {
    if (!node) return null;

    const isTarget = !node.isLocked && node.value === null;

    return (
      <div className="flex flex-col items-center">
        <div
          id={node.id}
          onDrop={(e) => handleDrop(e, node.id)}
          onDragOver={handleDragOver}
          onClick={() => handleResetNode(node.id)}
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold shadow-md border-2 transition-all",
            node.isLocked
              ? "bg-muted text-muted-foreground border-muted-foreground/50"
              : "cursor-pointer",
            node.value !== null
              ? "bg-primary/20 border-primary"
              : "bg-card border-dashed border-muted-foreground hover:border-primary hover:bg-primary/10",
            isTarget && "animate-pulse"
          )}
        >
          {node.value}
        </div>
      </div>
    );
  };

  const renderLines = (level: string[], levelIndex: number) => {
      // This is a simplified line rendering logic and might not be perfect for all tree structures.
      // It assumes a binary tree structure.
      if (levelIndex >= currentChallenge.levels.length - 1) return null;
      
      const parentNodes = currentChallenge.levels[levelIndex];
      const childNodes = currentChallenge.levels[levelIndex + 1];

      return parentNodes.map(parentId => {
          const parentNode = currentGameState.nodes[parentId];
          if (!parentNode) return null;

          const leftChildId = parentNode.children[0];
          const rightChildId = parentNode.children[1];
          const parentEl = document.getElementById(parentId);

          if (!parentEl) return null;

          const parentRect = parentEl.getBoundingClientRect();
          const containerRect = parentEl.closest('[data-container="tree-viz"]')?.getBoundingClientRect();
          if(!containerRect) return null;


          return (
            <React.Fragment key={parentId}>
              {leftChildId && <div className="absolute h-10 w-px bg-border -rotate-45" style={{ top: parentRect.top - containerRect.top + parentRect.height, left: parentRect.left - containerRect.left + parentRect.width/2 - 20, transformOrigin: 'top right' }} />}
              {rightChildId && <div className="absolute h-10 w-px bg-border rotate-45" style={{ top: parentRect.top - containerRect.top + parentRect.height, left: parentRect.left - containerRect.left + parentRect.width/2 + 20, transformOrigin: 'top left' }} />}
            </React.Fragment>
          );
      });
  }

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  if (isFinished) {
    const finalScore = Math.round(totalScore / treeGameChallenges.length);
    return (
     <div className="min-h-screen flex flex-col">
       {finalScore === 100 && <ConfettiCannon />}
       <Header />
       <main className="flex-grow flex items-center justify-center p-4">
           <Card className="w-full max-w-2xl text-center">
               <CardHeader>
                   <div className="mx-auto bg-primary rounded-full p-4 w-fit mb-4">
                       <Award className="h-10 w-10 text-primary-foreground" />
                   </div>
                   <CardTitle className="font-headline text-3xl">Challenge Complete!</CardTitle>
                   <CardDescription>Here are your results for the Tree Building Challenge.</CardDescription>
               </CardHeader>
               <CardContent className="space-y-6">
                   <div className="text-6xl font-bold text-primary">{finalScore}<span className="text-2xl text-muted-foreground">/100</span></div>
                   <div className="text-sm text-muted-foreground">
                       Your final average score across {treeGameChallenges.length} puzzles.
                   </div>
               </CardContent>
               <CardFooter>
                   <Button onClick={() => router.push('/dashboard')} className="w-full">
                       Back to Dashboard
                   </Button>
               </CardFooter>
           </Card>
       </main>
     </div>
   )
  }
  
  if (!currentChallenge || !currentGameState.nodes) {
    return <div>Loading challenge...</div>
  }
  
  const allNodesPlaced = currentGameState.options.length === 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <Card className="w-full max-w-4xl">
          <CardHeader>
             <div className="flex justify-between items-start">
                <div className="text-left">
                    <CardTitle className="font-headline text-3xl">Round 3: Tree Puzzles</CardTitle>
                    <CardDescription>Puzzle {currentChallengeIndex + 1} of {treeGameChallenges.length}. Drag numbers into the empty nodes to satisfy the condition.</CardDescription>
                </div>
                 <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md shrink-0">
                    <Clock className="h-5 w-5" />
                    <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
            </div>
            <Progress value={((currentChallengeIndex) / treeGameChallenges.length) * 100} className="mt-4" />
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg mb-6 text-center">
                <h3 className="font-bold text-lg text-primary flex items-center justify-center gap-2">
                    <GitBranch className="h-5 w-5"/>
                    Current Objective
                </h3>
                <p className="text-muted-foreground">{currentChallenge.instructions}</p>
            </div>

            {/* Tree Visualization */}
            <div className="relative mb-8 min-h-[350px]" data-container="tree-viz">
              {currentChallenge.levels.map((level, levelIndex) => (
                <div key={`level-${levelIndex}`} className="mb-10 flex justify-around items-center">
                  {level.map(nodeId => <div key={nodeId}>{renderNode(currentGameState.nodes[nodeId])}</div>)}
                </div>
              ))}
              {/* Note: Line rendering logic might need adjustment for complex non-binary trees */}
            </div>

            <div className="p-4 bg-muted/50 rounded-lg min-h-[100px]">
              <h3 className="font-semibold mb-4 text-center text-muted-foreground">Available Numbers</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {currentGameState.options.map(value => (
                  <div
                    key={value}
                    draggable
                    onDragStart={(e) => handleDragStart(e, value)}
                    className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold shadow-md border-2 bg-background border-dashed border-accent cursor-grab active:cursor-grabbing transition-transform hover:scale-110"
                  >
                    {value}
                  </div>
                ))}
                {currentGameState.options.length === 0 && (
                    <div className="text-center text-muted-foreground flex flex-col items-center gap-2">
                        <p>All numbers have been placed!</p>
                        <p className="text-sm">Click the button below to check your answer and proceed.</p>
                        <ArrowDown className="animate-bounce h-5 w-5 mt-2" />
                    </div>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center pt-6">
            <Button onClick={checkCurrentTree} disabled={!allNodesPlaced} className="bg-green-600 hover:bg-green-700 text-lg font-bold px-8 py-6">
                {currentChallengeIndex < treeGameChallenges.length - 1 ? 'Next Puzzle' : 'Finish Challenge'}
                <ArrowRight className="ml-2 h-5 w-5"/>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}

    