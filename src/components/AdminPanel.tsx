"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { PlayCircle, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AdminPanelProps {
    onContestStart: () => void;
}

export default function AdminPanel({ onContestStart }: AdminPanelProps) {
    const [duration, setDuration] = useState(3); // Default duration in hours
    const { toast } = useToast();

    const handleStartContest = () => {
        const endTime = new Date().getTime() + duration * 60 * 60 * 1000;
        localStorage.setItem('contestEndTime', endTime.toString());
        // Dispatch a storage event to notify other components/tabs
        window.dispatchEvent(new Event("storage"));
        onContestStart();

        toast({
            title: "Contest Started!",
            description: `The contest will run for ${duration} hour(s).`,
            className: "bg-green-500 text-white",
        })
    };

    return (
        <Card className="mb-8 bg-secondary border-primary/50">
            <CardHeader className="flex-row items-center gap-4">
                <Settings className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>Admin Panel</CardTitle>
                    <CardDescription>Configure and start the contest.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="duration">Contest Duration (hours)</Label>
                    <Input
                        id="duration"
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(parseFloat(e.target.value))}
                        min="0.1"
                        step="0.5"
                    />
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleStartContest} className="w-full">
                    <PlayCircle className="mr-2" /> Start Contest
                </Button>
            </CardFooter>
        </Card>
    );
}
