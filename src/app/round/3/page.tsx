
"use client";

import { useState, useEffect, DragEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { treeGameData, TreeNode, TreeLevel } from "@/lib/tree-game-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { ArrowDown } from "lucide-react";

const ROUND_TIME_LIMIT_SECONDS = 1800; // 30 minutes

export default function TreeGamePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [nodes, setNodes] = useState(treeGameData.nodes);
  const [options, setOptions] = useState([...treeGameData.options].sort(() => Math.random() - 0.5));
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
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

  const handleDragStart = (e: DragEvent<HTMLDivElement>, value: number) => {
    e.dataTransfer.setData("text/plain", value.toString());
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, nodeId: string) => {
    e.preventDefault();
    const droppedValue = parseInt(e.dataTransfer.getData("text/plain"), 10);
    const targetNode = nodes[nodeId];

    if (targetNode.isLocked || targetNode.value !== null) return;
    
    // Check if the value is already used
    const isUsed = Object.values(nodes).some(n => n.value === droppedValue);
    if(isUsed) return;


    setNodes(prev => ({
        ...prev,
        [nodeId]: { ...prev[nodeId], value: droppedValue }
    }));
    setOptions(prev => prev.filter(opt => opt !== droppedValue));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleResetNode = (nodeId: string) => {
    const nodeToReset = nodes[nodeId];
    if (!nodeToReset || nodeToReset.isLocked || nodeToReset.value === null) return;

    const value = nodeToReset.value as number;
    setOptions(prev => [...prev, value]);
    setNodes(prev => ({
        ...prev,
        [nodeId]: { ...prev[nodeId], value: null }
    }));
  };

  const finishGame = () => {
    if(isFinished) return;
    let correctCount = 0;
    const totalUnlockableNodes = Object.values(treeGameData.nodes).filter(n => !n.isLocked).length;

    Object.keys(treeGameData.solution).forEach(nodeId => {
      if (nodes[nodeId].value === treeGameData.solution[nodeId]) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / totalUnlockableNodes) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
      const pointsAwarded = Math.round(finalScore * 0.6); // 60 points for a perfect score
      updateLeaderboard(user.teamName, pointsAwarded);

      toast({
        title: "Tree Challenge Complete!",
        description: `You scored ${finalScore}%. ${pointsAwarded} points awarded to your team.`,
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

  const renderLines = (level: TreeLevel, levelIndex: number) => {
    if (levelIndex >= treeGameData.levels.length - 1) return null;
    
    return (
      <div key={`lines-${levelIndex}`} className="absolute inset-0 flex justify-around items-start -z-10" style={{top: `${levelIndex * 120 + 40}px`}}>
          {level.map(nodeId => {
              const node = nodes[nodeId];
              if (!node || (!node.children[0] && !node.children[1])) return null;
              
              const leftChild = node.children[0];
              const rightChild = node.children[1];
              const numChildren = (leftChild ? 1 : 0) + (rightChild ? 1 : 0);

              return (
                  <div key={`${nodeId}-lines`} className="relative w-full h-16 flex justify-center">
                       {/* This is a simplified representation. A real SVG implementation would be more accurate. */}
                      {leftChild && <div className="absolute top-full left-1/4 h-12 w-px bg-border -rotate-45 origin-top-left"/>}
                      {rightChild && <div className="absolute top-full right-1/4 h-12 w-px bg-border rotate-45 origin-top-right"/>}
                  </div>
              )
          })}
      </div>
    )
  }

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  if (isFinished) {
    return (
     <div className="min-h-screen flex flex-col">
       {score === 100 && <ConfettiCannon />}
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
                   <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                   <div className="text-sm text-muted-foreground">
                       You correctly placed {Math.round(score/100 * Object.keys(treeGameData.solution).length)} out of {Object.keys(treeGameData.solution).length} nodes.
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
  
  const allNodesPlaced = options.length === 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <Card className="w-full max-w-4xl mb-8">
          <CardHeader className="text-center">
             <div className="flex justify-between items-start">
                <div className="text-left">
                    <CardTitle className="font-headline text-3xl">Round 3: Build the Binary Search Tree</CardTitle>
                    <CardDescription>Drag the numbers from the pool below into the correct empty nodes to form a valid BST.</CardDescription>
                </div>
                 <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md shrink-0">
                    <Clock className="h-5 w-5" />
                    <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Tree Visualization */}
            <div className="relative mb-8 min-h-[350px]">
              {treeGameData.levels.map((level, levelIndex) => (
                <div key={`level-${levelIndex}`}>
                  <div 
                    className="flex justify-around items-center" 
                    style={{ marginBottom: '40px' }}
                  >
                    {level.map(nodeId => <div key={nodeId}>{renderNode(nodes[nodeId])}</div>)}
                  </div>
                   {renderLines(level, levelIndex)}
                </div>
              ))}
            </div>

            <div className="p-4 bg-muted/50 rounded-lg min-h-[100px]">
              <h3 className="font-semibold mb-4 text-center text-muted-foreground">Available Numbers</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {options.map(value => (
                  <div
                    key={value}
                    draggable
                    onDragStart={(e) => handleDragStart(e, value)}
                    className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold shadow-md border-2 bg-background border-dashed border-accent cursor-grab active:cursor-grabbing transition-transform hover:scale-110"
                  >
                    {value}
                  </div>
                ))}
                {options.length === 0 && (
                    <div className="text-center text-muted-foreground flex flex-col items-center gap-2">
                        <p>All numbers have been placed!</p>
                        <p className="text-sm">Click the button below to check your answer.</p>
                        <ArrowDown className="animate-bounce h-5 w-5 mt-2" />
                    </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button onClick={finishGame} disabled={!allNodesPlaced} className="bg-green-600 hover:bg-green-700 text-lg font-bold px-8 py-6">
            Check My Tree!
          </Button>
        </div>
      </main>
    </div>
  );
}
