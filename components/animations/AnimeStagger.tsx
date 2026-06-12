'use client';

import { useRef, useEffect, ReactNode } from 'react';

interface AnimeStaggerProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  stagger?: number;
  duration?: number;
  threshold?: number;
  className?: string;
}

export default function AnimeStagger({
  children, direction = 'up', delay = 0, stagger = 0.08, duration = 0.5, threshold = 0.15, className = '',
}: AnimeStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    const items = el.querySelectorAll('.anime-item');
    if (!items.length) return;

    const offsets = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };
    const initAnim = () => {
      const anime = (window as any).anime;
      if (!anime) return;
      anime({ targets: items, opacity: [0, 1], ...offsets[direction], delay: anime.stagger(stagger, { start: delay * 1000 }), duration: duration * 1000, easing: 'easeOutElastic(1, 0.5)' });
    };

    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { initAnim(); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [direction, delay, stagger, duration, threshold]);

  return <div ref={ref} className={className}>{children}</div>;
}
