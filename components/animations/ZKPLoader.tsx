'use client';

import { useState, useEffect } from 'react';

interface ZKPLoaderProps {
  label?: string;
  onComplete?: () => void;
  duration?: number;
}

export default function ZKPLoader({ label = 'Generating ZKP Proof...', onComplete, duration = 3000 }: ZKPLoaderProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setDone(true); onComplete?.(); }, duration);
    return () => clearTimeout(t);
  }, [duration, onComplete]);

  if (done) return null;

  return (
    <div className="glass-card p-6 inline-flex items-center gap-4">
      <div className="zkp-loader">
        <span className="zkp-dot" />
        <span className="zkp-dot" />
        <span className="zkp-dot" />
      </div>
      <div>
        <p className="text-sm text-slate-300 font-medium">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">Computing zero-knowledge proof on-chain</p>
      </div>
    </div>
  );
}
