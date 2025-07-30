"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { notFound, useParams } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

import Header from "@/components/Header";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CodeSubmissionForm from "./CodeSubmissionForm";
import { AlertTriangle, Timer } from "lucide-react";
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


export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();

  const problem = problems.find((p) => p.id === params.id);
  
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [time, setTime] = useState(0);
  const [warnings, setWarnings] = useState(0);
  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);
  const MAX_WARNINGS = 5;

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const escapePressCountRef = useRef(0);

  const enterFullscreen = useCallback(() => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
      element.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {
        // This can fail if not triggered by a user action, so we fail silently.
      });
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  },[]);


  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);
  
  useEffect(() => {
    // Start timer
    timerRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 1);
    }, 1000);

    enterFullscreen();

    const handleVisibilityChange = () => {
        if (document.hidden) {
            setWarnings(prev => {
                const newWarnings = prev + 1;
                if (newWarnings >= MAX_WARNINGS) {
                    toast({
                        variant: "destructive",
                        title: "Focus Mode Terminated",
                        description: "You have exceeded the maximum number of warnings.",
                    });
                    router.push('/dashboard');
                } else {
                    setIsAlertDialogOpen(true);
                }
                return newWarnings;
            });
        }
    };

    const handleFullscreenChange = () => {
        if (!document.fullscreenElement) {
            setIsFullscreen(false);
            escapePressCountRef.current += 1;
            if (escapePressCountRef.current >= 2) {
                toast({
                    variant: "destructive",
                    title: "Focus Mode Terminated",
                    description: "You have left the full-screen mode.",
                });
                router.push('/dashboard');
            }
        } else {
            setIsFullscreen(true);
            escapePressCountRef.current = 0; // Reset if they re-enter fullscreen
        }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);


    return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        document.removeEventListener('fullscreenchange', handleFullscreenChange);
        exitFullscreen();
    };
  }, [router, enterFullscreen, exitFullscreen, toast]);


  if (!problem) {
    notFound();
  }

  if (isLoading || !user) {
    return (
        <div className="min-h-screen bg-background">
            <Skeleton className="h-14 w-full" />
            <div className="container mx-auto p-4 grid md:grid-cols-2 lg:grid-cols-5 gap-12 mt-8">
                <Skeleton className="h-96 w-full md:col-span-1 lg:col-span-3" />
                <Skeleton className="h-96 w-full md:col-span-1 lg:col-span-2" />
            </div>
        </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h1 className="font-headline text-3xl font-bold mb-2">{problem.title}</h1>
        <p className="text-muted-foreground mb-8">Problem ID: {problem.id}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 md:gap-12">
          {/* Left side: Problem Description */}
          <div className="prose prose-invert max-w-none mb-8 md:mb-0 md:col-span-1 lg:col-span-2">
            <Accordion type="multiple" defaultValue={['statement', 'samples']} className="w-full">
              <AccordionItem value="statement">
                <AccordionTrigger className="font-headline text-lg">Problem Statement</AccordionTrigger>
                <AccordionContent className="text-muted-foreground whitespace-pre-wrap">
                  {problem.statement}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="format">
                <AccordionTrigger className="font-headline text-lg">Input/Output Format</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <h4 className="font-semibold text-foreground mb-1">Input Format</h4>
                  <p className="mb-4">{problem.inputFormat}</p>
                  <h4 className="font-semibold text-foreground mb-1">Output Format</h4>
                  <p>{problem.outputFormat}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="samples">
                <AccordionTrigger className="font-headline text-lg">Sample Cases</AccordionTrigger>
                <AccordionContent>
                  {problem.sampleCases.map((sample, index) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <h4 className="font-semibold text-foreground mb-1">Sample {index + 1}</h4>
                      <pre className="bg-muted p-3 rounded-md font-code text-sm">
                        <code className="block text-foreground/80"><span className="font-bold">Input:</span> {sample.input}</code>
                        <code className="block text-foreground/80"><span className="font-bold">Output:</span> {sample.output}</code>
                        {sample.explanation && <code className="block mt-2 text-foreground/60"><span className="font-bold">Explanation:</span> {sample.explanation}</code>}
                      </pre>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Right side: Code Editor */}
          <div className="md:col-span-1 lg:col-span-3">
            <CodeSubmissionForm problemId={problem.id} />
          </div>
        </div>
      </main>

      {/* Focus Mode UI */}
       <div className="fixed bottom-4 left-4 flex items-center gap-4">
            <div className="bg-background border rounded-lg p-2 flex items-center gap-2 shadow-lg">
                <Timer className="h-5 w-5 text-primary" />
                <span className="font-mono text-lg font-bold">{formatTime(time)}</span>
            </div>
            <div className="bg-destructive/20 border border-destructive/50 text-destructive-foreground rounded-lg p-2 flex items-center gap-2 shadow-lg">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <span className="font-mono text-lg font-bold">{warnings}/{MAX_WARNINGS}</span>
                 <span className="text-sm">Warnings</span>
            </div>
      </div>
      
       <AlertDialog open={isAlertDialogOpen} onOpenChange={setIsAlertDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-destructive" />
                <span>Focus Warning</span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              You have switched tabs. Please stay focused on the problem. You have {MAX_WARNINGS - warnings} {warnings === MAX_WARNINGS -1 ? 'warning' : 'warnings'} remaining before you are returned to the dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsAlertDialogOpen(false)}>
              I Understand
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
