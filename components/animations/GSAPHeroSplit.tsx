'use client';

import { useRef, useEffect } from 'react';

interface GSAPHeroSplitProps {
  text: string;
  highlight?: string;
  className?: string;
}

export default function GSAPHeroSplit({ text, highlight, className = '' }: GSAPHeroSplitProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;
    const words = container.querySelectorAll('.hero-word');
    if (!words.length) return;

    const init = () => {
      const gsap = (window as any).gsap;
      if (!gsap) return;
      gsap.fromTo(words, { opacity: 0, y: 40, rotateX: -20 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out' });
    };

    if ((window as any).gsap) { init(); return; }
    const check = setInterval(() => { if ((window as any).gsap) { clearInterval(check); init(); } }, 100);
    return () => clearInterval(check);
  }, []);

  if (!highlight) return <h1 ref={containerRef} className={className}>{text.split(' ').map((w, i) => <span key={i} className="hero-word inline-block mr-[0.3em]">{w}</span>)}</h1>;

  const parts = text.split(highlight);
  return (
    <h1 ref={containerRef} className={className}>
      {parts[0].split(' ').map((w, i) => <span key={i} className="hero-word inline-block mr-[0.3em]">{w}</span>)}
      <span className="hero-word inline-block glow-text">{highlight}</span>
      {parts[1]?.split(' ').map((w, i) => <span key={i} className="hero-word inline-block mr-[0.3em]">{w}</span>)}
    </h1>
  );
}
