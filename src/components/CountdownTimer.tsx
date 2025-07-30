"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TimerIcon, Hourglass } from 'lucide-react';

export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    } | null>(null);
    const [isClient, setIsClient] = useState(false);
    const [contestEndTime, setContestEndTime] = useState<number | null>(null);

    useEffect(() => {
        setIsClient(true);
        const endTime = localStorage.getItem('contestEndTime');
        if (endTime) {
            setContestEndTime(parseInt(endTime, 10));
        }

        const handleStorageChange = () => {
            const updatedEndTime = localStorage.getItem('contestEndTime');
            setContestEndTime(updatedEndTime ? parseInt(updatedEndTime, 10) : null);
        };
        window.addEventListener('storage', handleStorageChange);
        
        return () => window.removeEventListener('storage', handleStorageChange);

    }, []);

    useEffect(() => {
        if (!contestEndTime) {
            setTimeLeft(null);
            return;
        }

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const difference = contestEndTime - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);
                setTimeLeft({ days, hours, minutes, seconds });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [contestEndTime]);

    if (!isClient) {
        return null;
    }
    
    if (!timeLeft) {
        return (
             <Card className="mb-8 bg-card/50 border-dashed">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Contest Status</CardTitle>
                    <Hourglass className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <p className="text-lg font-semibold text-muted-foreground">Waiting for contest to begin...</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    const timeParts = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.minutes },
        { label: 'Secs', value: timeLeft.seconds },
    ];

    return (
        <Card className="mb-8 bg-card/50 border-dashed">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Time Remaining</CardTitle>
                <TimerIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-4 gap-4 text-center">
                    {timeParts.map((part, index) => (
                        <div key={index} className="flex flex-col items-center justify-center p-2 rounded-lg bg-background">
                            <div className="text-2xl font-bold font-headline text-primary">
                                {String(part.value).padStart(2, '0')}
                            </div>
                            <div className="text-xs text-muted-foreground">{part.label}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
