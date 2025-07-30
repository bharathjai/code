"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Header from "@/components/Header";
import { leaderboard } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function LeaderboardPage() {
    const { user, isLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
        router.push("/");
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen bg-background">
                <div className="container mx-auto p-4 max-w-5xl">
                    <Skeleton className="h-14 w-full mb-8" />
                    <Skeleton className="h-96 w-full" />
                </div>
            </div>
        );
    }

    const getRankColor = (rank: number) => {
        if (rank === 1) return 'text-yellow-400';
        if (rank === 2) return 'text-gray-400';
        if (rank === 3) return 'text-orange-400';
        return 'text-foreground';
    };

    return (
        <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8 max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
                <Trophy className="h-10 w-10 text-primary" />
                <div>
                    <h1 className="font-headline text-3xl md:text-4xl font-bold">Leaderboard</h1>
                    <p className="text-muted-foreground">See who is dominating the competition.</p>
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
                    {leaderboard.map((entry) => (
                    <TableRow key={entry.rank}>
                        <TableCell className="font-medium text-center">
                            <span className={`font-bold text-lg ${getRankColor(entry.rank)}`}>
                                {entry.rank}
                            </span>
                        </TableCell>
                        <TableCell className="font-semibold">{entry.teamName}</TableCell>
                        <TableCell className="text-right font-mono font-bold text-primary">{entry.score}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>
        </main>
        </div>
    );
}
