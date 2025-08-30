
"use client";

import { useState, useEffect, DragEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { gameItems, GameItem, Category } from "@/lib/dsa-game-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, CheckCircle2, XCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";

const ROUND_TIME_LIMIT_SECONDS = 1800; // 30 minutes

export default function DSAGamePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [unclassifiedItems, setUnclassifiedItems] = useState<GameItem[]>([]);
  const [categorizedItems, setCategorizedItems] = useState<Record<Category, GameItem[]>>({
    Array: [],
    Stack: [],
    Queue: [],
  });
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else {
      // Shuffle items for a new game
      setUnclassifiedItems([...gameItems].sort(() => Math.random() - 0.5));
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
  
  const handleDragStart = (e: DragEvent<HTMLDivElement>, item: GameItem) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(item));
  };
  
  const handleDrop = (e: DragEvent<HTMLDivElement>, category: Category) => {
    e.preventDefault();
    const item = JSON.parse(e.dataTransfer.getData("text/plain")) as GameItem;
    
    // Remove from unclassified
    setUnclassifiedItems(prev => prev.filter(i => i.id !== item.id));

    // Add to the new category
    setCategorizedItems(prev => ({
        ...prev,
        [category]: [...prev[category], item],
    }));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const finishGame = () => {
    if (isFinished) return;
    let correctCount = 0;
    const totalItems = gameItems.length;

    Object.entries(categorizedItems).forEach(([category, items]) => {
        items.forEach(item => {
            if (item.category === category) {
                correctCount++;
            }
        });
    });

    const finalScore = Math.round((correctCount / totalItems) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
        const pointsAwarded = Math.round(finalScore * 0.8); // 80 points for a perfect score
        updateLeaderboard(user.teamName, pointsAwarded);

        toast({
            title: "DSA Mini-Game Complete!",
            description: `You scored ${finalScore}%. ${pointsAwarded} points awarded to your team.`,
            className: "bg-primary text-primary-foreground",
        });
    }
  };

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  if (isFinished) {
     return (
      <div className="min-h-screen flex flex-col">
        {score === 100 && <ConfettiCannon />}
        <Header />
        <main className="flex-grow flex items-center justify-center p-4">
            <Card className="w-full max-w-3xl text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary rounded-full p-4 w-fit mb-4">
                        <Award className="h-10 w-10 text-primary-foreground" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Challenge Complete!</CardTitle>
                    <CardDescription>Here are your results for the DSA Mini-Game.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                    <div className="text-sm text-muted-foreground">
                        You correctly categorized {Math.round(score/100 * gameItems.length)} out of {gameItems.length} items.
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

  const categories: Category[] = ["Array", "Stack", "Queue"];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Card className="mb-8">
            <CardHeader className="flex-row justify-between items-center">
                <div>
                    <CardTitle className="font-headline text-2xl">Round 2: Data Structure Sorting</CardTitle>
                    <CardDescription>Drag each item from the list into its correct data structure category.</CardDescription>
                </div>
                 <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md">
                    <Clock className="h-5 w-5" />
                    <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
            </CardHeader>
            <CardContent>
                <div 
                    className="p-4 bg-muted/50 rounded-lg min-h-[120px] mb-6"
                    onDrop={(e) => handleDrop(e, 'Array')} // Drop on unclassified returns to list
                    onDragOver={handleDragOver}
                >
                    <h3 className="font-semibold mb-2 text-center text-muted-foreground">Unclassified Items</h3>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {unclassifiedItems.map(item => (
                            <div 
                                key={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item)}
                                className="bg-background p-2 rounded-md shadow-sm cursor-grab active:cursor-grabbing"
                            >
                                {item.name}
                            </div>
                        ))}
                         {unclassifiedItems.length === 0 && <p className="text-sm text-muted-foreground">All items have been categorized!</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map(category => (
                        <div key={category}>
                             <h3 className="font-headline text-lg font-bold text-center mb-4">{category}</h3>
                            <div 
                                onDrop={(e) => handleDrop(e, category)}
                                onDragOver={handleDragOver}
                                className="bg-muted/30 p-4 rounded-lg min-h-[200px] border-2 border-dashed border-muted-foreground/30 transition-colors"
                            >
                                {categorizedItems[category].map(item => (
                                     <div key={item.id} className="bg-card p-2 rounded-md shadow-sm mb-2">
                                        {item.name}
                                    </div>
                                ))}
                                {categorizedItems[category].length === 0 && <p className="text-center text-sm text-muted-foreground pt-16">Drop items here</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        <div className="flex justify-end">
            <Button onClick={finishGame} disabled={unclassifiedItems.length > 0} className="bg-green-600 hover:bg-green-700">
                Finish Game
            </Button>
        </div>
      </main>
    </div>
  );
}
