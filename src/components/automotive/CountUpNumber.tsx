import React, { useEffect, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  target,
  duration = 1600,
  decimals = 0,
  suffix = ''
}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(target);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease Out Quart curve: 1 - pow(1 - x, 4)
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const val = easeProgress * target;
      setCurrent(val);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCurrent(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [target, duration]);

  const formatted = decimals > 0 
    ? current.toFixed(decimals) 
    : Math.floor(current).toLocaleString('en-US');

  return (
    <span className="tabular-nums font-extrabold tracking-tight">
      {formatted}{suffix}
    </span>
  );
};
