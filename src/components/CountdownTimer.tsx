
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TimerIcon, Hourglass, PauseCircle } from 'lucide-react';

export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    } | null>(null);
    const [isClient, setIsClient] = useState(false);
    const [contestStatus, setContestStatus] = useState<'waiting' | 'running' | 'paused' | 'ended'>('waiting');


    useEffect(() => {
        setIsClient(true);
        
        const updateTimerState = () => {
            const endTime = localStorage.getItem('contestEndTime');
            const pausedTime = localStorage.getItem('contestPausedTime');

            if (pausedTime) {
                setContestStatus('paused');
                const totalSeconds = Math.floor(parseInt(pausedTime, 10) / 1000);
                const days = Math.floor(totalSeconds / (60 * 60 * 24));
                const hours = Math.floor((totalSeconds / (60*60)) % 24);
                const minutes = Math.floor((totalSeconds / 60) % 60);
                const seconds = totalSeconds % 60;
                setTimeLeft({ days, hours, minutes, seconds });
            } else if (endTime) {
                setContestStatus('running');
                const now = new Date().getTime();
                const difference = parseInt(endTime, 10) - now;
                if (difference > 0) {
                     const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                    const minutes = Math.floor((difference / 1000 / 60) % 60);
                    const seconds = Math.floor((difference / 1000) % 60);
                    setTimeLeft({ days, hours, minutes, seconds });
                } else {
                    setContestStatus('ended');
                    setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                }
            } else {
                setContestStatus('waiting');
                setTimeLeft(null);
            }
        };
        
        updateTimerState();
        const timerInterval = setInterval(updateTimerState, 1000);

        window.addEventListener('storage', updateTimerState);
        
        return () => {
            clearInterval(timerInterval);
            window.removeEventListener('storage', updateTimerState);
        };

    }, []);


    if (!isClient) {
        return null;
    }
    
    // This component is now deprecated with per-round controls, so we render nothing.
    // It is kept in the codebase in case global timer functionality is desired again.
    return null;

    /*
    if (contestStatus === 'waiting' || !timeLeft) {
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

    if (contestStatus === 'paused') {
         return (
             <Card className="mb-8 bg-card/50 border-dashed border-yellow-500/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-yellow-400">Contest Paused</CardTitle>
                    <PauseCircle className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <p className="text-lg font-semibold text-muted-foreground">The contest is currently paused.</p>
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
    
    const isEnded = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;


    return (
        <Card className="mb-8 bg-card/50 border-dashed">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{isEnded ? "Contest Over" : "Time Remaining"}</CardTitle>
                <TimerIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                {isEnded ? (
                     <div className="text-center py-8">
                        <p className="text-lg font-semibold text-destructive">Time's up!</p>
                    </div>
                ) : (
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
                )}
            </CardContent>
        </Card>
    );
    */
}
