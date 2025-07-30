
"use client";

import { useEffect, useRef, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems, useFocusModeChance, getRemainingChances } from "@/lib/mock-data";

import Header from "@/components/Header";
import { Skeleton } from "@/components/ui/skeleton";
import CodeSubmissionForm from "./CodeSubmissionForm";
import { ProblemDetailView } from "./ProblemDetailView";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import FocusModeExitDialog from "./FocusModeExitDialog";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const focusModeActive = useRef(false);
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const problem = problems.find((p) => p.id === params.id);

  const enterFullScreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      focusModeActive.current = true;
    } catch (err) {
      console.error("Error attempting to enable full-screen mode:", err);
      // This is a fallback, but the button should prevent this.
      alert("Could not enter focus mode. Please enable fullscreen permissions.");
      router.push("/dashboard");
    }
  };

  const handleStartSession = () => {
    if (user?.teamName) {
        useFocusModeChance(user.teamName);
    }
    setSessionStarted(true);
    enterFullScreen();
  }

  const handleConfirmExit = () => {
    setIsExitDialogOpen(false);
    focusModeActive.current = false; // Prevent re-triggering
    if (document.fullscreenElement) {
        document.exitFullscreen();
    }
    router.push("/dashboard?terminated=true");
  };

  const handleCancelExit = () => {
    setIsExitDialogOpen(false);
    // Re-enter fullscreen if they cancelled the dialog
    enterFullScreen();
  };

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!sessionStarted) return;

    const handleFullscreenChange = () => {
      // document.fullscreenElement will be null if we exited fullscreen
      if (!document.fullscreenElement && focusModeActive.current) {
        setIsExitDialogOpen(true);
      }
    };
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && focusModeActive.current) {
        setIsExitDialogOpen(true);
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      // Ensure we exit fullscreen if the component unmounts for any reason
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    };
  }, [sessionStarted]);


  if (!problem) {
    notFound();
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-background">
        <Skeleton className="h-14 w-full" />
        <div className="container mx-auto p-4 grid md:grid-cols-2 gap-12 mt-8">
          <Skeleton className="h-[calc(100vh-100px)] w-full" />
          <Skeleton className="h-[calc(100vh-100px)] w-full" />
        </div>
      </div>
    );
  }

  if (!sessionStarted) {
    return (
        <div className="h-screen flex flex-col">
            <Header />
            <main className="flex-grow flex items-center justify-center p-4">
                <Card className="max-w-xl text-center shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">{problem.title}</CardTitle>
                        <CardDescription>You are about to enter Focus Mode.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-6">
                            Once you start, you must remain in full-screen. Exiting will void your attempt. This will use one of your team's remaining attempts.
                        </p>
                        <Button size="lg" onClick={handleStartSession}>
                            <PlayCircle className="mr-2 h-5 w-5" />
                            Start Challenge
                        </Button>
                         <p className="text-sm text-muted-foreground mt-4">
                            You have {getRemainingChances(user.teamName)} attempts remaining.
                        </p>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <Header />
      <FocusModeExitDialog
        isOpen={isExitDialogOpen}
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />
      <main className="flex-grow flex flex-col">
        <ResizablePanelGroup
          direction="horizontal"
          className="flex-grow w-full border-t"
        >
          <ResizablePanel defaultSize={40}>
            <div className="h-full overflow-y-auto p-4 md:p-6">
              <ProblemDetailView problem={problem} />
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={60}>
            <CodeSubmissionForm problem={problem} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </div>
  );
}
