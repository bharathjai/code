
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import { getLeaderboard, LeaderboardEntry } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import RoundsSection from "@/components/RoundsSection";
import VideoBackground from "@/components/VideoBackground";

export const dynamic = "force-dynamic";

export default function LeaderboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  
  // Fetch and sort data ONLY ONCE during component initialization.
  // This is the key fix to prevent re-render loops.
  const [leaderboardData] = useState<LeaderboardEntry[]>(() => {
    if (typeof window !== 'undefined') {
        const data = getLeaderboard();
        return [...data].sort((a, b) => b.score - a.score);
    }
    return [];
  });

  // This effect handles user authentication and redirection.
  // It is now completely separate from the data fetching logic.
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-background">
        <VideoBackground />
        <Header />
        <div className="container mx-auto p-4 max-w-5xl">
          <Skeleton className="h-14 w-full mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-yellow-400";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-orange-400";
    return "text-foreground";
  };

  return (
    <>
      <VideoBackground />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8 max-w-5xl">
          <div className="flex items-center gap-4 mb-8">
            <Trophy className="h-10 w-10 text-accent" />
            <div>
              <h1 className="font-headline text-3xl md:text-4xl font-bold">Leaderboard</h1>
              <p className="text-muted-foreground">
                See who is dominating the competition.
              </p>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px] text-center">Rank</TableHead>
                    <TableHead>Team Name</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboardData.length > 0 ? (
                    leaderboardData.map((entry, index) => (
                      <TableRow key={entry.teamName}>
                        <TableCell className="font-medium text-center">
                          <span
                            className={`font-bold text-lg ${getRankColor(index + 1)}`}
                          >
                            {index + 1}
                          </span>
                        </TableCell>
                        <TableCell className="font-semibold">
                          {entry.teamName}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-primary">
                          {entry.score}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="text-center text-muted-foreground py-8"
                      >
                        No teams have scored any points yet. Be the first!
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <RoundsSection />
        </main>
      </div>
    </>
  );
}
