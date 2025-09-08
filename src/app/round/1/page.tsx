
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { mcqQuestions, MCQQuestion, markRound1AsCompleted } from "@/lib/mcq-data";
import { updateLeaderboard } from "@/lib/mock-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Clock, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ConfettiCannon from "@/components/ConfettiCannon";

const ROUND_TIME_LIMIT_SECONDS = 1800; // 30 minutes

const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

const getTeamQuizKey = (teamName: string) => `borderland-quiz-order-${teamName}`;


export default function MCQChallengePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [shuffledQuestions, setShuffledQuestions] = useState<MCQQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT_SECONDS);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else if (user) {
        // For simplicity, we'll still use localStorage for the quiz order to avoid DB writes for this.
        const teamQuizKey = getTeamQuizKey(user.teamName);
        const storedOrder = localStorage.getItem(teamQuizKey);

        if (storedOrder) {
            setShuffledQuestions(JSON.parse(storedOrder));
        } else {
            const newShuffledOrder = shuffleArray([...mcqQuestions]);
            localStorage.setItem(teamQuizKey, JSON.stringify(newShuffledOrder));
            setShuffledQuestions(newShuffledOrder);
        }
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (isFinished) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          finishQuiz();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  const handleOptionChange = (questionId: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const finishQuiz = async () => {
    if (isFinished) return;

    let calculatedScore = 0;
    shuffledQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        calculatedScore++;
      }
    });
    
    const finalScore = Math.round((calculatedScore / shuffledQuestions.length) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (user?.teamName) {
        const pointsAwarded = Math.round(finalScore * 0.5); // Example: 0.5 points per percentage point
        await updateLeaderboard(user.teamName, pointsAwarded);
        await markRound1AsCompleted(user.teamName);

        toast({
            title: "MCQ Challenge Completed!",
            description: `You scored ${finalScore}%. ${pointsAwarded} points awarded to your team.`,
            className: "bg-primary text-primary-foreground",
        });
    }
  };
  
  if (isLoading || !user || shuffledQuestions.length === 0) {
    return <div>Loading...</div>;
  }
  
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;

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
                    <CardDescription>Here are your results for Round 1.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-6xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                     <div className="max-h-60 overflow-y-auto space-y-4 p-4 bg-muted/50 rounded-lg">
                        {shuffledQuestions.map(q => (
                            <div key={q.id} className="text-left p-3 rounded-md bg-background">
                                <p className="font-semibold">{q.id}. {q.question}</p>
                                <div className={`flex items-center gap-2 mt-2 text-sm ${answers[q.id] === q.correctAnswer ? 'text-green-500' : 'text-destructive'}`}>
                                    {answers[q.id] === q.correctAnswer ? <CheckCircle2 className="h-4 w-4"/> : <XCircle className="h-4 w-4" />}
                                    <span>Your answer: {answers[q.id] || "No answer"}</span>
                                </div>
                                {answers[q.id] !== q.correctAnswer && (
                                    <div className="flex items-center gap-2 mt-1 text-sm text-green-400">
                                         <CheckCircle2 className="h-4 w-4"/>
                                         <span>Correct answer: {q.correctAnswer}</span>
                                    </div>
                                )}
                                <p className="text-xs text-muted-foreground mt-2 border-t pt-2">{q.explanation}</p>
                            </div>
                        ))}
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <div className="flex justify-between items-center">
                <div>
                    <CardTitle className="font-headline text-2xl">Round 1: MCQ Challenge</CardTitle>
                    <CardDescription>Question {currentQuestionIndex + 1} of {shuffledQuestions.length}</CardDescription>
                </div>
                <div className="flex items-center gap-2 text-primary font-semibold font-mono bg-primary/10 px-3 py-1 rounded-md">
                    <Clock className="h-5 w-5" />
                    <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
            </div>
            <Progress value={progress} className="mt-4" />
          </CardHeader>
          <CardContent className="space-y-6 min-h-[250px]">
            <p className="font-semibold text-lg">{currentQuestion.question}</p>
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={(value) => handleOptionChange(currentQuestion.id, value)}
              className="space-y-2"
            >
              {currentQuestion.options.map((option, index) => (
                <Label key={index} className="flex items-center gap-4 p-3 rounded-lg border has-[:checked]:bg-primary/10 has-[:checked]:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value={option} id={`q${currentQuestion.id}-o${index}`} />
                  {option}
                </Label>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
              Previous
            </Button>
            {currentQuestionIndex === shuffledQuestions.length - 1 ? (
                <Button onClick={finishQuiz} className="bg-green-600 hover:bg-green-700">
                    Finish
                </Button>
            ) : (
                <Button onClick={handleNext}>
                    Next
                </Button>
            )}
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
