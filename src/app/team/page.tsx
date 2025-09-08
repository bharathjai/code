
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { getTeamMembers } from "@/lib/team-data";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { onSnapshot, doc } from "firebase/firestore";
import { firestore } from "@/lib/firebase";

export default function TeamPage() {
    const { user, isLoading } = useUser();
    const router = useRouter();
    const [teamMembers, setTeamMembers] = useState<string[]>([]);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/");
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            const teamDocRef = doc(firestore, "teams", user.teamName);
            const unsubscribe = onSnapshot(teamDocRef, (doc) => {
                if (doc.exists()) {
                    setTeamMembers(doc.data().members || []);
                }
            });

            return () => unsubscribe();
        }
    }, [user]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen bg-background">
                 <Header />
                <div className="container mx-auto p-4 max-w-5xl">
                    <Skeleton className="h-14 w-full mb-8" />
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8 max-w-3xl">
                <div className="flex items-center gap-4 mb-8">
                    <Users className="h-10 w-10 text-accent" />
                    <div>
                        <h1 className="font-headline text-3xl md:text-4xl font-bold">Team: {user.teamName}</h1>
                        <p className="text-muted-foreground">Here are the members of your team.</p>
                    </div>
                </div>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Team Members ({teamMembers.length} / 3)</CardTitle>
                        <CardDescription>Below is the list of participants registered under your team name.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {teamMembers.length > 0 ? (
                            <ul className="space-y-4">
                                {teamMembers.map((memberName, index) => (
                                    <li key={index} className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
                                        <UserCircle className="h-8 w-8 text-primary" />
                                        <span className="text-lg font-semibold">{memberName}</span>
                                        {memberName === user.username && (
                                            <span className="text-xs font-bold text-primary-foreground bg-primary px-2 py-1 rounded-full ml-auto">
                                                You
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center text-muted-foreground py-8">
                                No members found for this team.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
