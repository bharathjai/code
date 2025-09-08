
"use client";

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

export default function AdminPanel() {
    const { toast } = useToast();

    const handleClearData = () => {
        // This function is now more of a placeholder as we move to Firestore.
        // A real admin panel would need secure server-side functions to clear the database.
        toast({
            title: "Action Not Implemented",
            description: "Clearing the Firestore database requires server-side admin privileges and is not implemented in this prototype.",
            variant: "destructive",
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
                <p className="text-sm text-muted-foreground">The "Reset Contest Data" button is a placeholder. In a real-world application, this would trigger a secure server function to clear the Firestore database. This action would be irreversible.</p>
            </CardContent>
            <CardFooter>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full sm:w-auto">
                            <Trash2 className="mr-2" /> Reset All Contest Data (Placeholder)
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This action is a placeholder and will not actually clear the database. A real implementation would require a secure, server-side function to prevent unauthorized data deletion.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearData}>
                            Acknowledge
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardFooter>
        </Card>
    );
}
