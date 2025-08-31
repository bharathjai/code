
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { algoRaceScenarios, Scenario } from "@/lib/algo-race-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Clock, Rocket, Check, X } from "lucide-react";
import ConfettiCannon from "@/components/ConfettiCannon";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { markRound2GameAsCompleted } from "@/lib/round-2-games";

const ROUND_TIME_LIMIT_SECONDS = 300; // 5 minutes

const shuffleArray = (array: any[]) => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function AlgoRacePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else {
      setScenarios(shuffleArray(algoRaceScenarios));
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

  const handleAnswerSelect = (scenarioId: number, option: string) => {
    setAnswers(prev => ({ ...prev, [scenarioId]: option }));
    setTimeout(() => {
      if (currentScenarioIndex < scenarios.length - 1) {
        setCurrentScenarioIndex(currentScenarioIndex + 1);
      } else {
        finishGame();
      }
    }, 300); // Short delay to show selection
  };

  const finishGame = () => {
    if (isFinished) return;

    let correctCount = 0;
    scenarios.forEach(scenario => {
      if (answers[scenario.id] === scenario.correct) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / scenarios.length) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
      const pointsAwarded = Math.round(finalScore * 0.5); // 50 points for a perfect score
      updateLeaderboard(user.teamName, pointsAwarded);
      markRound2GameAsCompleted(user.teamName, "algo-race");
      toast({
        title: "Algo Race Complete!",
        description: `You scored ${finalScore}%. ${pointsAwarded} points awarded to your team.`,
        className: "bg-primary text-primary-foreground",
      });
    }
  };

  if (isLoading || !user || scenarios.length === 0) {
    return <div>Loading...</div>;
  }
  
  const currentScenario = scenarios[currentScenarioIndex];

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
              <CardTitle className="font-headline text-3xl">Race Finished!</CardTitle>
              <CardDescription>Here are your results for the Algo Race.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
              <p className="text-muted-foreground">You correctly answered {Math.round(score / 100 * scenarios.length)} out of {scenarios.length} scenarios.</p>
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
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <Rocket className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle className="font-headline text-2xl">Algo Race</CardTitle>
                  <CardDescription>Choose the most efficient algorithm for the job!</CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md">
                <Clock className="h-5 w-5" />
                <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
            <Progress value={((currentScenarioIndex + 1) / scenarios.length) * 100} />
          </CardHeader>
          <CardContent className="min-h-[300px]">
            <p className="text-lg font-semibold text-center mb-6 p-4 bg-muted rounded-lg">
                {currentScenario.scenario}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentScenario.options.map(option => {
                    const isSelected = answers[currentScenario.id] === option;
                    return (
                         <Button 
                            key={option}
                            variant="outline"
                            size="lg"
                            className={`h-auto py-4 justify-start text-left whitespace-normal ${isSelected ? (option === currentScenario.correct ? 'bg-green-500/20 border-green-500' : 'bg-destructive/20 border-destructive') : ''}`}
                            onClick={() => handleAnswerSelect(currentScenario.id, option)}
                         >
                            {isSelected && (option === currentScenario.correct ? <Check className="mr-2 h-5 w-5 text-green-500" /> : <X className="mr-2 h-5 w-5 text-destructive" />)}
                            {option}
                        </Button>
                    )
                })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
