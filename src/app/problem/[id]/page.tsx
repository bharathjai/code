"use client";

import { useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { problems } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

import Header from "@/components/Header";
import { Skeleton } from "@/components/ui/skeleton";
import CodeSubmissionForm from "./CodeSubmissionForm";
import { ProblemDetailView } from "./ProblemDetailView";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export default function ProblemPage() {
  const { user, isLoading } = useUser();
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const problem = problems.find((p) => p.id === params.id);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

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
