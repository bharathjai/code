
"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { codeSnippets, Snippet } from "@/lib/code-guesser-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Award, Clock, Bot, Check, X } from "lucide-react";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import CodeEditor from "@/components/CodeEditor";
import { markRound2GameAsCompleted } from "@/lib/round-2-games";

const ROUND_TIME_LIMIT_SECONDS = 600; // 10 minutes

const shuffleArray = (array: any[]) => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function CodeGuesserPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [currentSnippetIndex, setCurrentSnippetIndex] = useState(0);
  const [userGuess, setUserGuess] = useState("");
  const [results, setResults] = useState<(boolean | null)[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else {
      const shuffled = shuffleArray(codeSnippets);
      setSnippets(shuffled);
      setResults(new Array(shuffled.length).fill(null));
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userGuess.trim()) return;

    const currentSnippet = snippets[currentSnippetIndex];
    const isCorrect = userGuess.trim().toLowerCase() === currentSnippet.answer.toLowerCase();
    
    const newResults = [...results];
    newResults[currentSnippetIndex] = isCorrect;
    setResults(newResults);

    if (currentSnippetIndex === snippets.length - 1) {
      finishGame(newResults);
    } else {
      setTimeout(() => {
        setCurrentSnippetIndex(currentSnippetIndex + 1);
        setUserGuess("");
      }, 1000);
    }
  };

  const finishGame = (finalResults?: (boolean | null)[]) => {
    if (isFinished) return;
    const res = finalResults || results;
    const correctCount = res.filter(r => r === true).length;

    const finalScore = Math.round((correctCount / snippets.length) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
      const pointsAwarded = Math.round(finalScore * 0.7); // 70 points for a perfect score
      updateLeaderboard(user.teamName, pointsAwarded);
      markRound2GameAsCompleted(user.teamName, "code-guesser");
      toast({
        title: "Code Guesser Complete!",
        description: `You scored ${finalScore}%. ${pointsAwarded} points awarded to your team.`,
        className: "bg-primary text-primary-foreground",
      });
    }
  };
  
  if (isLoading || !user || snippets.length === 0) {
    return <div>Loading...</div>;
  }
  
  const currentSnippet = snippets[currentSnippetIndex];
  const result = results[currentSnippetIndex];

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
              <CardTitle className="font-headline text-3xl">Game Over!</CardTitle>
              <CardDescription>Here are your results for the Code Guesser.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
               <p className="text-muted-foreground">You correctly guessed {Math.round(score / 100 * snippets.length)} out of {snippets.length} snippets.</p>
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex justify-center items-center">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                    <Bot className="h-8 w-8 text-primary" />
                    <div>
                        <CardTitle className="font-headline text-2xl">Code Guesser</CardTitle>
                        <CardDescription>What's the output of this code?</CardDescription>
                    </div>
                </div>
              <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md">
                <Clock className="h-5 w-5" />
                <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
            <Progress value={((currentSnippetIndex + 1) / snippets.length) * 100} />
          </CardHeader>
          <CardContent className="min-h-[350px]">
            <div className="h-64 bg-card rounded-lg overflow-hidden border">
               <CodeEditor value={currentSnippet.code} language={currentSnippet.language} onChange={() => {}} />
            </div>
            <form onSubmit={handleSubmit} className="mt-6 flex gap-4">
              <Input
                placeholder="Type your guess..."
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                disabled={result !== null}
                className="text-lg font-mono"
              />
              <Button type="submit" size="lg" disabled={result !== null}>Guess</Button>
            </form>
             {result !== null && (
                <div className={`mt-4 p-3 rounded-md flex items-center gap-2 text-lg font-semibold ${result ? 'bg-green-500/20 text-green-500' : 'bg-destructive/20 text-destructive'}`}>
                    {result ? <Check/> : <X/>}
                    {result ? 'Correct!' : `Wrong! The answer was: ${currentSnippet.answer}`}
                </div>
             )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
