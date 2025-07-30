"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { PlayCircle, Settings, Trash2 } from 'lucide-react';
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

    const handleClearData = () => {
        sessionStorage.removeItem("borderland-leaderboard");
        sessionStorage.removeItem("borderland-solved");
        sessionStorage.removeItem("borderland-focus-chances");
        // We need to reload to make sure all components reflect the cleared state
        window.location.reload();
        toast({
            title: "Data Cleared",
            description: "All participant data has been reset.",
        });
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
            <CardFooter className="flex-col sm:flex-row gap-2">
                <Button onClick={handleStartContest} className="w-full sm:w-auto flex-grow">
                    <PlayCircle className="mr-2" /> Start Contest
                </Button>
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
                            and attempts.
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
