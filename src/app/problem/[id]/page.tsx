"use client";

import { useEffect, useRef, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems, useFocusModeChance } from "@/lib/mock-data";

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

export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const focusModeActive = useRef(false);
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);

  const problem = problems.find((p) => p.id === params.id);

  const enterFullScreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      focusModeActive.current = true;
    } catch (err) {
      console.error("Error attempting to enable full-screen mode:", err);
      alert("Could not enter focus mode. Please enable fullscreen permissions.");
      router.push("/dashboard");
    }
  };

  const handleConfirmExit = () => {
    setIsExitDialogOpen(false);
    focusModeActive.current = false; // Prevent re-triggering
    router.push("/dashboard?terminated=true");
  };

  const handleCancelExit = () => {
    setIsExitDialogOpen(false);
    enterFullScreen();
  };

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!user || !problem) return;

    const initialEnterFullScreen = async () => {
        if (user.teamName) {
            useFocusModeChance(user.teamName);
        }
        await enterFullScreen();
    }

    const handleFullscreenChange = () => {
      // document.fullscreenElement will be null if we exited fullscreen
      if (!document.fullscreenElement && focusModeActive.current) {
        setIsExitDialogOpen(true);
      }
    };

    initialEnterFullScreen();
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      // Ensure we exit fullscreen if the component unmounts for any reason
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    };
  }, [user, problem, router]);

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
