'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HashChain from '@/components/animations/HashChain';

export default function SecurityDashboardPage() {
  const [threat, setThreat] = useState(12);
  const [collusionScore, setCollusionScore] = useState(1.4);

  useEffect(() => {
    const t = setInterval(() => {
      setThreat(Math.floor(Math.random() * 20) + 2);
      setCollusionScore(+(Math.random() * 2 + 0.5).toFixed(1));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const threatColor = threat < 10 ? 'text-green-400' : threat < 25 ? 'text-yellow-400' : 'text-red-400';
  const threatLabel = threat < 10 ? 'Low' : threat < 25 ? 'Moderate' : 'High';
  const threatBar = threat < 10 ? 'bg-green-400' : threat < 25 ? 'bg-yellow-400' : 'bg-red-400';

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Security Operations</span>
        <h1 className="text-4xl font-bold mt-2">Security Dashboard</h1>
        <p className="text-slate-400 mt-2">Real-time blockchain audit trail, collusion detection, and live threat monitoring across all exam sessions.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* Hash Chain Audit Trail */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-6 md:col-span-2">
          <div className="mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Audit Trail</span>
            <h2 className="text-2xl font-bold mt-1">Hash-Chain Blockchain Verifier</h2>
            <p className="text-xs text-slate-500 mt-1">Every exam variant, result, and certificate is linked in an immutable hash chain on Polygon Mumbai.</p>
          </div>
          <div className="space-y-6">
            {[
              { label: 'Block #1,847,221', hash: '0x7bC2d...3fA1e', prev: '0x0000...0000', tx: 'Exam Variants Generated (156)' },
              { label: 'Block #1,847,222', hash: '0x9aB3e...2cD8f', prev: '0x7bC2d...3fA1e', tx: 'ZKP Proofs Verified (156)' },
              { label: 'Block #1,847,223', hash: '0x4fD8a...1bE7c', prev: '0x9aB3e...2cD8f', tx: 'SBT Certificates Minted (42)' },
            ].map((b, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-blue-500/30">
                <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-blue-400" />
                <div className="text-xs text-blue-300 font-mono font-medium">{b.label}</div>
                <div className="text-xs text-slate-500 font-mono mt-1">
                  <span className="text-slate-400">hash:</span> {b.hash} &middot; <span className="text-slate-400">prev:</span> {b.prev}
                </div>
                <HashChain blocks={6} />
                <div className="text-xs text-slate-500 mt-1">{b.tx}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Threat Meter */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="glass-card p-8 text-center">
            <span className="text-xs text-slate-500 font-semibold tracking-widest uppercase">Live Threat Meter</span>
            <div className={`text-6xl font-extrabold my-4 ${threatColor}`}>{threat}</div>
            <div className={`text-sm font-semibold ${threatColor}`}>{threatLabel} Threat Level</div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden mt-4">
              <motion.div key={threat} initial={{ width: 0 }} animate={{ width: `${threat * 2}%` }} transition={{ duration: 0.5 }}
                className={`h-full rounded-full ${threatBar}`} />
            </div>
            <p className="text-xs text-slate-500 mt-4">Auto-refreshes every 4s</p>
          </div>
          <div className="glass-card p-8 text-center">
            <div className="text-xs text-slate-500 font-semibold tracking-widest uppercase">Collusion Score</div>
            <div className="text-5xl font-extrabold text-purple-400 my-3">{collusionScore}%</div>
            <p className="text-xs text-slate-500">Cross-session answer similarity</p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-green-400">
              <i className="fas fa-shield-check" /> No suspicious patterns
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: '247,832', label: 'Blocks Verified', icon: 'fa-cube', color: 'text-blue-400' },
          { value: '0', label: 'Chain Breaches', icon: 'fa-shield', color: 'text-green-400' },
          { value: '1.2s', label: 'Avg Verification Time', icon: 'fa-bolt', color: 'text-yellow-400' },
          { value: '100%', label: 'Uptime', icon: 'fa-check-circle', color: 'text-emerald-400' },
        ].map((s) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-5 text-center">
            <i className={`fas ${s.icon} ${s.color} text-xl mb-2`} />
            <div className="text-2xl font-extrabold text-white">{s.value}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
