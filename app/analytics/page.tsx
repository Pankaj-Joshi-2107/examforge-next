'use client';

import { motion } from 'framer-motion';
import AnimeStagger from '@/components/animations/AnimeStagger';
import { DoughnutChart, LineChart, BarChart } from '@/components/charts/ExamCharts';

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Analytics</span>
        <h1 className="text-4xl font-bold mt-2">Analytics Dashboard</h1>
        <p className="text-slate-400 mt-2">Monitor variant diversity, difficulty distribution, and examination fairness metrics across all sessions.</p>
      </div>

      {/* KPI Cards */}
      <AnimeStagger stagger={0.08}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { value: '2,847,392', label: 'Total Variants Generated', icon: 'fa-cubes', color: 'text-blue-400' },
            { value: '99.2%', label: 'Difficulty Consistency', icon: 'fa-bullseye', color: 'text-green-400' },
            { value: '7.4', label: 'Avg Difficulty Score', icon: 'fa-gauge-high', color: 'text-purple-400' },
            { value: '1.4s', label: 'Avg Generation Time', icon: 'fa-bolt', color: 'text-yellow-400' },
          ].map((k) => (
            <div key={k.label} className="anime-item glass-card p-5 text-center">
              <i className={`fas ${k.icon} ${k.color} text-xl mb-2`} />
              <div className="text-2xl font-extrabold text-white">{k.value}</div>
              <div className="text-xs text-slate-500 mt-1">{k.label}</div>
            </div>
          ))}
        </div>
      </AnimeStagger>

      {/* Diversity Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10 mb-8">
        <div className="mb-8">
          <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Access Analysis</span>
          <h2 className="text-2xl font-bold mt-1">Rural vs Urban Access Distribution</h2>
        </div>
        <DoughnutChart />
      </motion.div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-10">
          <div className="mb-8">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">History</span>
            <h2 className="text-2xl font-bold mt-1">Leak Incidents (2005–2026)</h2>
          </div>
          <LineChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-10">
          <div className="mb-8">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Quality</span>
            <h2 className="text-2xl font-bold mt-1">Feature Impact Metrics</h2>
          </div>
          <BarChart />
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10">
        <div className="mb-8">
          <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Activity</span>
          <h2 className="text-2xl font-bold mt-1">Recent Generation Activity</h2>
        </div>
        <div className="space-y-4">
          {[
            { action: 'Generated 2,847 variants for "Newton\'s Second Law"', time: '2 min ago', type: 'generate' },
            { action: 'Verified fairness score: 7.2 ± 0.15 for Physics batch', time: '15 min ago', type: 'verify' },
            { action: 'Template "DNA Replication" updated — 3 new variables added', time: '1 hr ago', type: 'update' },
            { action: 'New exam session created — 1,243 candidates', time: '3 hr ago', type: 'session' },
            { action: 'Quality check passed — 98.7% validity across all subjects', time: '6 hr ago', type: 'quality' },
          ].map((a, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm ${
                a.type === 'generate' ? 'bg-blue-500/20 text-blue-400' :
                a.type === 'verify' ? 'bg-green-500/20 text-green-400' :
                a.type === 'update' ? 'bg-purple-500/20 text-purple-400' :
                a.type === 'session' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-cyan-500/20 text-cyan-400'
              }`}>
                <i className={`fas fa-${
                  a.type === 'generate' ? 'cubes' :
                  a.type === 'verify' ? 'shield-check' :
                  a.type === 'update' ? 'pen' :
                  a.type === 'session' ? 'users' : 'check-circle'
                }`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-300">{a.action}</p>
                <p className="text-xs text-slate-500 mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
