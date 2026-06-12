'use client';

import { useState } from 'react';
import ZKPLoader from './ZKPLoader';

export default function SBTMinting() {
  const [step, setStep] = useState<'idle' | 'proving' | 'success'>('idle');

  return (
    <div className="space-y-4">
      {step === 'idle' && (
        <button onClick={() => setStep('proving')} className="btn-primary">
          <i className="fas fa-certificate" /> Mint SBT Certificate
        </button>
      )}
      {step === 'proving' && (
        <ZKPLoader
          label="Proving exam integrity via ZKP..."
          onComplete={() => setStep('success')}
        />
      )}
      {step === 'success' && (
        <div className="sbt-success glass-card p-8 text-center sbt-glow border-green-500/30">
          <div className="text-5xl text-green-400 mb-4">
            <i className="fas fa-check-circle" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">SBT Minted Successfully</h3>
          <p className="hash-address text-xs text-slate-500 mb-4">
            0x7bC2d...3fA1e
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
            <i className="fas fa-shield-check" /> Verified on Polygon Mumbai
          </div>
        </div>
      )}
    </div>
  );
}
