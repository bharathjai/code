"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Construction } from "lucide-react";

export default function ComplexityMatchPage() {
    const router = useRouter();
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow flex items-center justify-center p-4">
                <Card className="w-full max-w-lg text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                            <Construction className="h-10 w-10 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-3xl">Complexity Match</CardTitle>
                        <CardDescription>This game is under construction.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            The challenge you are trying to access is not yet available. Please check back later.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={() => router.push('/round/2')} className="w-full">
                            Back to Round 2 Hub
                        </Button>
                    </CardFooter>
                </Card>
            </main>
        </div>
    );
}
