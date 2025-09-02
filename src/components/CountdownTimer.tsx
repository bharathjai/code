
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TimerIcon, Hourglass, PauseCircle } from 'lucide-react';

export default function CountdownTimer() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null;
    }
    
    // This component is now deprecated with per-round controls, so we render nothing.
    // It is kept in the codebase in case global timer functionality is desired again.
    return null;
}
