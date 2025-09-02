
"use client";

import { Suspense } from 'react';
import Header from "@/components/Header";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardContent from './DashboardContent';
import VideoBackground from "@/components/VideoBackground";

function DashboardSkeleton() {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto p-4 max-w-5xl">
                <Skeleton className="h-14 w-full mb-8" />
                <Skeleton className="h-32 w-full mb-8" />
                <div className="grid gap-6 md:grid-cols-2">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
      </div>
    )
}

export default function DashboardPage() {
  return (
    <>
      <VideoBackground />
      <div className="min-h-screen flex flex-col">
        <Header />
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardContent />
        </Suspense>
      </div>
    </>
  );
}
