"use client";

import { useState, useEffect, useCallback } from 'react';

type CountdownTimerProps = {
  targetDate: string;
};

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const calculateTimeLeft = useCallback(() => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This effect runs only on the client, after hydration
    setIsClient(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  if (!isClient) {
    // Render a placeholder on the server and during hydration
    return (
        <div className="flex items-center space-x-2" dir="ltr">
            <div className="text-center bg-accent text-accent-foreground rounded-md p-2 min-w-[50px]">
                <div className="text-2xl font-bold">--</div>
                <div className="text-xs">روز</div>
            </div>
            <div className="text-center bg-accent text-accent-foreground rounded-md p-2 min-w-[50px]">
                <div className="text-2xl font-bold">--</div>
                <div className="text-xs">ساعت</div>
            </div>
            <div className="text-center bg-accent text-accent-foreground rounded-md p-2 min-w-[50px]">
                <div className="text-2xl font-bold">--</div>
                <div className="text-xs">دقیقه</div>
            </div>
            <div className="text-center bg-accent text-accent-foreground rounded-md p-2 min-w-[50px]">
                <div className="text-2xl font-bold">--</div>
                <div className="text-xs">ثانیه</div>
            </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2" dir="ltr">
      {Object.entries(timeLeft).map(([interval, value]) => (
        <div key={interval} className="text-center bg-accent/80 text-accent-foreground rounded-md p-2 min-w-[50px] shadow-inner">
          <div className="text-2xl font-bold font-mono">{String(value).padStart(2, '0')}</div>
          <div className="text-xs capitalize">
            {interval === 'days' ? 'روز' : interval === 'hours' ? 'ساعت' : interval === 'minutes' ? 'دقیقه' : 'ثانیه'}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
