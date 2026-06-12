'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimeStagger from '@/components/animations/AnimeStagger';
import { LineChart, DoughnutChart } from '@/components/charts/ExamCharts';

export default function DashboardPage() {
  const [mode, setMode] = useState<'traditional' | 'examforge'>('traditional');

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Security Impact Analysis</span>
        <h1 className="text-4xl font-bold mt-2">Leakage Risk Assessment</h1>
        <p className="text-slate-400 mt-2">Compare the catastrophic impact of traditional paper leaks vs. the isolated risk of ExamForge's distributed model.</p>
      </div>

      {/* Risk Meter */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass-card p-12 text-center mb-12">
        <div className="flex justify-center mb-6">
          <div
            className={`rounded-full border-4 transition-all duration-700 ease-out flex items-center justify-center ${
              mode === 'examforge' ? 'w-16 h-16 border-green-400' : 'w-[280px] h-[280px] border-red-400'
            }`}
          >
            <div className="text-center">
              <div className={`text-2xl font-bold ${mode === 'examforge' ? 'text-green-400' : 'text-red-400'}`}>
                {mode === 'examforge' ? 'Isolated' : 'Catastrophic'}
              </div>
              <div className="text-xs text-slate-500 mt-1">Leak Impact Level</div>
            </div>
          </div>
        </div>
        <div className="flex gap-4 justify-center">
          <button onClick={() => setMode('traditional')} className="btn-secondary">
            <i className="fas fa-file-lines" /> Traditional Model
          </button>
          <button onClick={() => setMode('examforge')} className="btn-primary">
            <i className="fas fa-shield-halved" /> ExamForge Model
          </button>
        </div>
      </motion.div>

      {/* Impact Cards */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid md:grid-cols-2 gap-8 items-center mb-12">
        {mode === 'traditional' && (
          <div className="glass-card p-8 text-center col-span-2 max-w-lg mx-auto">
            <div className="text-5xl text-red-400 mb-3"><i className="fas fa-file-lines" /></div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-4">Traditional Model</div>
            <div className="text-6xl font-extrabold text-red-400">1</div>
            <div className="text-sm text-slate-400 mb-4">Master Paper for 10M Candidates</div>
            <div className="security-badge text-red-400 border-red-400/20 bg-red-400/10 mb-4">Leak Impact: Catastrophic</div>
            <p className="text-sm text-slate-500">A single leak compromises all 10 million candidates. Exam must be cancelled. Credibility destroyed.</p>
          </div>
        )}
        {mode === 'examforge' && (
          <div className="glass-card p-8 text-center col-span-2 max-w-lg mx-auto">
            <div className="text-5xl text-green-400 mb-3"><i className="fas fa-shield-halved" /></div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-4">ExamForge Model</div>
            <div className="text-6xl font-extrabold text-green-400">10M</div>
            <div className="text-sm text-slate-400 mb-4">Unique Papers for 10M Candidates</div>
            <div className="security-badge mb-4">Leak Impact: Isolated</div>
            <p className="text-sm text-slate-500">A leak affects only 1 candidate. National examination remains secure. Zero disruption.</p>
          </div>
        )}
      </motion.div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10">
          <div className="mb-8">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Trend Data</span>
            <h2 className="text-2xl font-bold mt-1">Leakage Incident Reduction</h2>
          </div>
          <LineChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10">
          <div className="mb-8">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Access</span>
            <h2 className="text-2xl font-bold mt-1">Rural vs Urban Access</h2>
          </div>
          <DoughnutChart />
        </motion.div>
      </div>

      {/* Key Metrics */}
      <AnimeStagger stagger={0.08}>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { value: '99.97%', label: 'Risk Reduction', color: 'text-green-400' },
            { value: '10M+', label: 'Papers Protected', color: 'text-blue-400' },
            { value: '0', label: 'Mass Leaks Since Launch', color: 'text-emerald-400' },
            { value: '24/7', label: 'Monitoring Coverage', color: 'text-purple-400' },
          ].map((m) => (
            <div key={m.label} className="anime-item glass-card p-6 text-center">
              <div className={`text-3xl font-extrabold ${m.color}`}>{m.value}</div>
              <div className="text-xs text-slate-500 mt-2">{m.label}</div>
            </div>
          ))}
        </div>
      </AnimeStagger>
    </div>
  );
}
