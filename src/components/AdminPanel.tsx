
"use client";

import { Dispatch, SetStateAction } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Settings, Trash2 } from 'lucide-react';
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
import type { RoundsState } from '@/app/dashboard/page';

const ROUNDS_STATUS_KEY = 'borderland-rounds-status';

const createInitialState = (): RoundsState => {
    const initialState: RoundsState = {};
    const ROUND_IDS = ["round-1", "round-2", "round-3", "round-4"];
    ROUND_IDS.forEach(id => initialState[id] = 'Not Started');
    return initialState;
}


export default function AdminPanel({
    setRounds
}: {
    setRounds: Dispatch<SetStateAction<RoundsState>>;
}) {
    const { toast } = useToast();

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
        
        const initialState = createInitialState();
        setRounds(initialState);
        localStorage.setItem(ROUNDS_STATUS_KEY, JSON.stringify(initialState));


        toast({
            title: "Contest Data Cleared",
            description: "All participant progress has been reset.",
        });
    };

    return (
        <Card className="mb-8 bg-secondary border-primary/50">
            <CardHeader className="flex-row items-center gap-4">
                <Settings className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>Admin Panel</CardTitle>
                    <CardDescription>Manage the contest for all participants.</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">The "Reset Contest Data" button will clear all team registrations, scores, and round completion data from the browser's storage. This action is irreversible.</p>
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
                            participant progress data from their browsers (session/local storage).
                            It's best to ask participants to reload their page after this action.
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
