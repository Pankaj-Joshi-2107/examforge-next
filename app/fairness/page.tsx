'use client';

import { motion } from 'framer-motion';
import AnimeStagger from '@/components/animations/AnimeStagger';
import { BarChart } from '@/components/charts/ExamCharts';

const papers = [
  { label: 'Paper A', score: 7.1, pct: 71, color: 'bg-blue-400' },
  { label: 'Paper B', score: 7.0, pct: 70, color: 'bg-green-400' },
  { label: 'Paper C', score: 7.2, pct: 72, color: 'bg-purple-400' },
];

export default function FairnessPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Fairness Verification</span>
        <h1 className="text-4xl font-bold mt-2">AI Fairness Analysis Dashboard</h1>
        <p className="text-slate-400 mt-2">Every generated paper undergoes rigorous AI-driven fairness analysis to ensure all candidates receive equivalent assessment difficulty.</p>
      </div>

      <AnimeStagger stagger={0.1}>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {papers.map((p) => (
            <div key={p.label} className="anime-item glass-card p-8">
              <div className={`text-4xl font-extrabold mb-2 ${p.color.replace('bg-', 'text-')}`}>{p.score}</div>
              <div className="text-sm text-slate-400 mb-4">{p.label} - Difficulty Score</div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className={`h-full rounded-full ${p.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </AnimeStagger>

      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
          <i className="fas fa-shield-check" /> Difficulty Difference Within Approved Threshold (±0.3)
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10 mb-8">
        <div className="mb-8">
          <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Impact Metrics</span>
          <h2 className="text-2xl font-bold mt-1">Feature Impact Comparison</h2>
        </div>
        <BarChart />
      </motion.div>

      <AnimeStagger stagger={0.08}>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: 'Cross-Paper Consistency', value: '99.2%', color: 'text-green-400' },
            { label: 'Max Difficulty Variance', value: '±0.2', color: 'text-blue-400' },
            { label: 'Papers Analyzed', value: '247,832', color: 'text-white' },
          ].map((m) => (
            <div key={m.label} className="anime-item glass-card p-6">
              <div className="text-xs text-slate-500 mb-2">{m.label}</div>
              <div className={`text-3xl font-extrabold ${m.color}`}>{m.value}</div>
              <div className="text-xs text-slate-500 mt-1">In Current Batch</div>
            </div>
          ))}
        </div>
      </AnimeStagger>
    </div>
  );
}
