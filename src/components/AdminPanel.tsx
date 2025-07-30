
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { PlayCircle, Settings, Trash2, PauseCircle, Resume } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


interface AdminPanelProps {
    onContestStart: () => void;
}

export default function AdminPanel({ onContestStart }: AdminPanelProps) {
    const [duration, setDuration] = useState(3); // Default duration in hours
    const [contestStarted, setContestStarted] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const { toast } = useToast();

     useEffect(() => {
        const handleStorageChange = () => {
            const endTime = localStorage.getItem('contestEndTime');
            const pausedTime = localStorage.getItem('contestPausedTime');
            setContestStarted(!!endTime || !!pausedTime);
            setIsPaused(!!pausedTime && !endTime);
        };

        window.addEventListener('storage', handleStorageChange);
        handleStorageChange();

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const handleStartContest = () => {
        const endTime = new Date().getTime() + duration * 60 * 60 * 1000;
        localStorage.setItem('contestEndTime', endTime.toString());
        localStorage.removeItem('contestPausedTime');
        window.dispatchEvent(new Event("storage"));
        onContestStart();
        setContestStarted(true);
        setIsPaused(false);

        toast({
            title: "Contest Started!",
            description: `The contest will run for ${duration} hour(s).`,
            className: "bg-green-500 text-white",
        })
    };

    const handlePauseContest = () => {
        const endTime = localStorage.getItem('contestEndTime');
        if (!endTime) return;

        const remainingTime = parseInt(endTime, 10) - new Date().getTime();
        localStorage.setItem('contestPausedTime', remainingTime.toString());
        localStorage.removeItem('contestEndTime');
        window.dispatchEvent(new Event("storage"));
        setIsPaused(true);

        toast({
            title: "Contest Paused",
            description: "The timer has been stopped for all participants.",
        });
    };

    const handleResumeContest = () => {
        const pausedTime = localStorage.getItem('contestPausedTime');
        if (!pausedTime) return;

        const newEndTime = new Date().getTime() + parseInt(pausedTime, 10);
        localStorage.setItem('contestEndTime', newEndTime.toString());
        localStorage.removeItem('contestPausedTime');
        window.dispatchEvent(new Event("storage"));
        setIsPaused(false);
        
        toast({
            title: "Contest Resumed",
            description: "The timer is running again.",
            className: "bg-green-500 text-white",
        });
    };

    const handleClearData = () => {
        sessionStorage.removeItem("borderland-leaderboard");
        sessionStorage.removeItem("borderland-solved");
        sessionStorage.removeItem("borderland-focus-chances");
        localStorage.removeItem('contestEndTime');
        localStorage.removeItem('contestPausedTime');
        window.location.reload();
        toast({
            title: "Data Cleared",
            description: "All participant and contest data has been reset.",
        });
    };

    return (
        <Card className="mb-8 bg-secondary border-primary/50">
            <CardHeader className="flex-row items-center gap-4">
                <Settings className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>Admin Panel</CardTitle>
                    <CardDescription>Configure and manage the contest.</CardDescription>
                </div>
            </CardHeader>
            {!contestStarted && (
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
            )}
            <CardFooter className="flex-col sm:flex-row gap-2">
                 {!contestStarted ? (
                    <Button onClick={handleStartContest} className="w-full sm:w-auto flex-grow">
                        <PlayCircle className="mr-2" /> Start Contest
                    </Button>
                ) : isPaused ? (
                     <Button onClick={handleResumeContest} className="w-full sm:w-auto flex-grow bg-green-600 hover:bg-green-700">
                        <Resume className="mr-2" /> Resume Contest
                    </Button>
                ) : (
                    <Button onClick={handlePauseContest} variant="outline" className="w-full sm:w-auto flex-grow">
                        <PauseCircle className="mr-2" /> Pause Contest
                    </Button>
                )}

                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full sm:w-auto">
                            <Trash2 className="mr-2" /> Clear All Data
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete all
                            participant data, including leaderboard scores, solved problems,
                            and attempts. It will also stop and reset the contest timer.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearData}>
                            Yes, clear data
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardFooter>
        </Card>
    );
}
