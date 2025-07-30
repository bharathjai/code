"use client";

import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

export default function ConfettiCannon() {
  const [windowDimension, setWindowDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Check if window is defined (so it's running on the client)
    if (typeof window !== 'undefined') {
        setWindowDimension({ width: window.innerWidth, height: window.innerHeight });

        const handleResize = () => {
            setWindowDimension({ width: window.innerWidth, height: window.innerHeight });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  if (windowDimension.width === 0) {
      return null;
  }

  return (
    <Confetti
      width={windowDimension.width}
      height={windowDimension.height}
      recycle={false}
      numberOfPieces={500}
      tweenDuration={10000}
      className="!z-[200]"
    />
  );
}
