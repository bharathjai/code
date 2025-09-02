
"use client";

import { useState, useEffect } from 'react';

interface SecurityWatermarkProps {
  text: string;
}

export default function SecurityWatermark({ text }: SecurityWatermarkProps) {
  const [dateTime, setDateTime] = useState(new Date());
  const [position, setPosition] = useState({ top: '10%', left: '10%' });

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    const posInterval = setInterval(() => {
        setPosition({
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
        })
    }, 5000); // Change position every 5 seconds

    return () => {
      clearInterval(timeInterval);
      clearInterval(posInterval);
    };
  }, []);

  const formattedDate = dateTime.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = dateTime.toLocaleTimeString();

  return (
    <div
      className="pointer-events-none absolute z-10 text-foreground/5 transition-all duration-1000 ease-linear"
      style={{ top: position.top, left: position.left, transform: 'rotate(-15deg)' }}
    >
      <p className="text-lg font-bold">{text}</p>
      <p className="text-sm">{formattedDate}</p>
      <p className="text-sm">{formattedTime}</p>
    </div>
  );
}
