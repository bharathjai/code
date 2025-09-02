
"use client";

import { useEffect, useRef, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems, getRemainingChances, useFocusModeChance } from "@/lib/mock-data";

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
import { useToast } from "@/hooks/use-toast";
import SecurityWatermark from "@/components/SecurityWatermark";

export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const focusModeActive = useRef(false);
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [showSecurityFlash, setShowSecurityFlash] = useState(false);
  const [remainingChances, setRemainingChances] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      setRemainingChances(getRemainingChances(user.teamName));
    }
  }, [user]);

  const problem = problems.find((p) => p.id === params.id);

  const enterFullScreen = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if ((document.documentElement as any).webkitRequestFullscreen) {
        await (document.documentElement as any).webkitRequestFullscreen();
      } else if ((document.documentElement as any).msRequestFullscreen) {
        await (document.documentElement as any).msRequestFullscreen();
      }
      focusModeActive.current = true;
    } catch (err) {
      console.error("Error attempting to enable full-screen mode:", err);
      alert("Could not enter focus mode. Please enable fullscreen permissions.");
      router.push("/dashboard");
    }
  };
  
  const triggerSecurityFlash = () => {
    setShowSecurityFlash(true);
    setTimeout(() => {
        setShowSecurityFlash(false);
    }, 1500); // Show flash for 1.5 seconds
  }

  const handleStartSession = () => {
    if (user) {
      useFocusModeChance(user.teamName);
      setSessionStarted(true);
      enterFullScreen();
    }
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
        triggerSecurityFlash();
        setIsExitDialogOpen(true);
      }
    };
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && focusModeActive.current) {
        triggerSecurityFlash();
        setIsExitDialogOpen(true);
      }
    }

    const disableAction = (e: Event) => {
        e.preventDefault();
        toast({
            variant: "destructive",
            title: "Action Disabled",
            description: "Copy/paste is disabled in Focus Mode for security reasons."
        });
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener('copy', disableAction);
    document.addEventListener('cut', disableAction);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener('copy', disableAction);
      document.removeEventListener('cut', disableAction);
      // Ensure we exit fullscreen if the component unmounts for any reason
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    };
  }, [sessionStarted, toast]);


  if (!problem) {
    notFound();
  }

  if (isLoading || !user || remainingChances === null) {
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
                           Once you start, you must remain in full-screen. Exiting will void your attempt and will be recorded. This will count as one of your attempts.
                        </p>
                        <Button size="lg" onClick={handleStartSession}>
                            <PlayCircle className="mr-2 h-5 w-5" />
                            Start Challenge
                        </Button>
                         <p className="text-sm text-muted-foreground mt-4">
                            You have {remainingChances} attempts remaining.
                        </p>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header disabled={sessionStarted} />
      {showSecurityFlash && (
          <div className="fixed inset-0 bg-black z-[200] flex items-center justify-center text-white text-4xl font-bold">
              Team: {user.teamName}
          </div>
      )}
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
            <div className="h-full overflow-y-auto p-4 md:p-6 relative">
              <SecurityWatermark text={user.teamName} />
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
