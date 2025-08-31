
"use client";

import { useState, useEffect, DragEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { gameItems, GameItem, Category } from "@/lib/dsa-game-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { markRound2GameAsCompleted } from "@/lib/round-2-games";


const ROUND_TIME_LIMIT_SECONDS = 300; // 5 minutes
const ItemType = 'GAME_ITEM';

interface DraggableItemProps {
  item: GameItem;
}

const DraggableItem = ({ item }: DraggableItemProps) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemType,
    item: { id: item.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={cn(
        "bg-background p-2 rounded-md shadow-sm cursor-grab active:cursor-grabbing",
        isDragging && "opacity-50"
      )}
    >
      {item.name}
    </div>
  );
};


interface DropZoneProps {
    category: Category;
    items: GameItem[];
    onDrop: (item: { id: number }, category: Category) => void;
}

const DropZone = ({ category, items, onDrop }: DropZoneProps) => {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: ItemType,
        drop: (item: { id: number }) => onDrop(item, category),
        collect: (monitor) => ({
        isOver: !!monitor.isOver(),
        }),
    }));

    return (
        <div>
            <h3 className="font-headline text-lg font-bold text-center mb-4">{category}</h3>
            <div
                ref={drop}
                className={cn(
                "bg-muted/30 p-4 rounded-lg min-h-[200px] border-2 border-dashed border-muted-foreground/30 transition-colors",
                isOver && "bg-primary/20 border-primary"
                )}
            >
                {items.map(item => (
                    <div key={item.id} className="bg-card p-2 rounded-md shadow-sm mb-2">
                        {item.name}
                    </div>
                ))}
                {items.length === 0 && <p className="text-center text-sm text-muted-foreground pt-16">Drop items here</p>}
            </div>
        </div>
    );
};


export default function DSASortingGamePage() {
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
  
  const handleDrop = (item: { id: number }, category: Category) => {
    const droppedItem = unclassifiedItems.find(i => i.id === item.id);
    if (!droppedItem) return;
    
    setUnclassifiedItems(prev => prev.filter(i => i.id !== item.id));
    setCategorizedItems(prev => ({
        ...prev,
        [category]: [...prev[category], droppedItem],
    }));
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
        markRound2GameAsCompleted(user.teamName, "dsa-sorting");
        toast({
            title: "DSA Sorting Complete!",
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
                    <CardDescription>Here are your results for the DSA Sorting Game.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                    <div className="text-sm text-muted-foreground">
                        You correctly categorized {Math.round(score/100 * gameItems.length)} out of {gameItems.length} items.
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => router.push('/round/2')} className="w-full">
                        Back to Round 2 Hub
                    </Button>
                </CardFooter>
            </Card>
        </main>
      </div>
    )
  }

  const categories: Category[] = ["Array", "Stack", "Queue"];

  return (
    <DndProvider backend={HTML5Backend}>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Card className="mb-8">
            <CardHeader className="flex-row justify-between items-center">
                <div>
                    <CardTitle className="font-headline text-2xl">DSA Sorting Game</CardTitle>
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
                >
                    <h3 className="font-semibold mb-2 text-center text-muted-foreground">Unclassified Items</h3>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {unclassifiedItems.map(item => (
                           <DraggableItem key={item.id} item={item} />
                        ))}
                         {unclassifiedItems.length === 0 && <p className="text-sm text-muted-foreground">All items have been categorized!</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map(category => (
                       <DropZone key={category} category={category} items={categorizedItems[category]} onDrop={handleDrop} />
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
    </DndProvider>
  );
}
