"use client";

import { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
}

export function Countdown({ targetDate }: CountdownProps) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Minutes: Math.floor((difference / 1000 / 60) % 60),
        Seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    // Set initial value on client mount to avoid hydration mismatch
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    if (timeLeft[interval] === undefined) return null;
    return (
      <div key={interval} className="text-center p-1">
        <div className="font-bold text-lg text-primary">{String(timeLeft[interval]).padStart(2, '0')}</div>
        <div className="text-xs text-muted-foreground uppercase">{interval}</div>
      </div>
    );
  });

  return (
    <div className="border-t pt-4 mt-4">
        <h4 className="text-sm font-medium mb-2 text-center text-foreground">Event Starts In</h4>
        <div className="flex justify-around items-center bg-muted/50 rounded-lg p-2">
        {timerComponents.length ? timerComponents : <span className="text-center w-full text-destructive font-semibold">Event has started!</span>}
        </div>
    </div>
  );
}
