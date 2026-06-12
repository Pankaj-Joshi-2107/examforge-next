'use client';

import { useRef, useEffect, useState } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function ScrollTriggerCounter({ end, suffix = '', label, duration = 2 }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const frame = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * end));
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [visible, end, duration]);

  return (
    <div ref={ref} className="glass-card p-8 text-center">
      <div className="text-4xl font-extrabold text-white glow-text">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-slate-400 mt-2">{label}</div>
    </div>
  );
}
