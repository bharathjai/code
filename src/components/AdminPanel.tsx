
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { PlayCircle, Settings, Trash2, StopCircle } from 'lucide-react';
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
import { cn } from '@/lib/utils';

type RoundStatus = 'Not Started' | 'In Progress' | 'Finished';
type RoundsState = Record<string, RoundStatus>;

const ROUND_IDS = ["round-1", "round-2", "round-3", "round-4"];

const createInitialState = (): RoundsState => {
    const initialState: RoundsState = {};
    ROUND_IDS.forEach(id => initialState[id] = 'Not Started');
    return initialState;
}

export default function AdminPanel({ onContestStart }: { onContestStart: (rounds: RoundsState) => void }) {
    const [rounds, setRounds] = useState<RoundsState>(createInitialState);
    const { toast } = useToast();

     useEffect(() => {
        const getStoredState = () => {
             const storedState = localStorage.getItem('borderland-rounds-status');
             if (storedState) {
                setRounds(JSON.parse(storedState));
            }
        }
        getStoredState();

        const handleStorageChange = () => {
           getStoredState();
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const updateRoundStatus = (roundId: string, status: RoundStatus) => {
        const newRoundsState = { ...rounds, [roundId]: status };
        localStorage.setItem('borderland-rounds-status', JSON.stringify(newRoundsState));
        setRounds(newRoundsState); // Update local state immediately
        onContestStart(newRoundsState); // Notify parent component of change
        
        toast({
            title: `Round ${roundId.split('-')[1]} Updated`,
            description: `Status changed to: ${status}`,
            className: status === 'In Progress' ? "bg-green-500 text-white" : "bg-primary text-primary-foreground",
        })
    };

    const handleClearData = () => {
        // Clear all relevant storage keys
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('borderland-')) {
                localStorage.removeItem(key);
            }
        });
        Object.keys(sessionStorage).forEach(key => {
            if (key.startsWith('borderland-')) {
                sessionStorage.removeItem(key);
            }
        });
        // Reset rounds status in state and storage
        const initial = createInitialState();
        localStorage.setItem('borderland-rounds-status', JSON.stringify(initial));
        setRounds(initial);
        onContestStart(initial);

        window.location.reload(); // Force a reload to clear all state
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
                    <CardDescription>Manage individual rounds of the contest.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {ROUND_IDS.map((roundId, index) => (
                        <div key={roundId} className="p-4 bg-background/50 rounded-lg border">
                            <h4 className="font-bold text-lg mb-2">Round {index + 1}</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                                Current status: 
                                <span className={cn(
                                    "font-semibold",
                                    rounds[roundId] === 'In Progress' && 'text-green-400',
                                    rounds[roundId] === 'Finished' && 'text-destructive',
                                )}> {rounds[roundId]}</span>
                            </p>
                            <div className="flex gap-2">
                                <Button 
                                    size="sm"
                                    onClick={() => updateRoundStatus(roundId, 'In Progress')}
                                    disabled={rounds[roundId] === 'In Progress'}
                                    className="w-full bg-green-600 hover:bg-green-700"
                                >
                                    <PlayCircle className="mr-2 h-4 w-4" /> Start
                                </Button>
                                <Button 
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => updateRoundStatus(roundId, 'Finished')}
                                    disabled={rounds[roundId] === 'Finished' || rounds[roundId] === 'Not Started'}
                                    className="w-full"
                                >
                                    <StopCircle className="mr-2 h-4 w-4" /> End
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full sm:w-auto">
                            <Trash2 className="mr-2" /> Reset All Contest Data
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete all
                            participant data, including leaderboard scores, solved problems,
                            and round statuses. It will reset the entire contest.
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
