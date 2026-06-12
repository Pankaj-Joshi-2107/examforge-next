'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const sessions = [
  { id: 'EXF-2026-001', subject: 'Physics', candidates: 1243, status: 'active', progress: '68%' },
  { id: 'EXF-2026-002', subject: 'Chemistry', candidates: 892, status: 'active', progress: '42%' },
  { id: 'EXF-2026-003', subject: 'Mathematics', candidates: 2105, status: 'active', progress: '91%' },
  { id: 'EXF-2026-004', subject: 'Biology', candidates: 567, status: 'completed', progress: '100%' },
  { id: 'EXF-2026-005', subject: 'Geography', candidates: 143, status: 'completed', progress: '100%' },
];

export default function ExamCenterPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const filtered = sessions.filter((s) => s.status === activeTab);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Exam Operations</span>
        <h1 className="text-4xl font-bold mt-2">Exam Center</h1>
        <p className="text-slate-400 mt-2">Monitor live exam sessions, generate new assessments, and track candidate progress in real-time.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: '1,847', label: 'Active Sessions', icon: 'fa-chart-simple' },
          { value: '23', label: 'Completed Today', icon: 'fa-check-circle' },
          { value: '7.2', label: 'Avg Difficulty', icon: 'fa-gauge-high' },
          { value: '4,332', label: 'Candidates Online', icon: 'fa-users' },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5 text-center"
          >
            <i className={`fas ${m.icon} text-blue-400 text-xl mb-2`} />
            <div className="text-2xl font-extrabold text-white">{m.value}</div>
            <div className="text-xs text-slate-500 mt-1">{m.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 mb-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Generate New Exam Session</h2>
            <p className="text-sm text-slate-400 mt-1">Create a new concept-based exam with unique papers for every candidate.</p>
          </div>
          <Link href="/templates" className="btn-primary">
            <i className="fas fa-plus-circle" /> New Session
          </Link>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['active', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab ? 'bg-blue-500 text-white' : 'btn-secondary'
            }`}
          >
            {tab} <span className="text-xs ml-1 opacity-60">({sessions.filter((s) => s.status === tab).length})</span>
          </button>
        ))}
      </div>

      {/* Sessions Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-xs uppercase tracking-widest">
                <th className="text-left p-4 font-semibold">Session ID</th>
                <th className="text-left p-4 font-semibold">Subject</th>
                <th className="text-left p-4 font-semibold">Candidates</th>
                <th className="text-left p-4 font-semibold">Progress</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-4 font-medium text-blue-300">{s.id}</td>
                  <td className="p-4 text-slate-300">{s.subject}</td>
                  <td className="p-4 text-slate-300">{s.candidates.toLocaleString()}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 rounded-full bg-white/5 overflow-hidden max-w-[120px]">
                        <div className="h-full rounded-full bg-blue-400" style={{ width: s.progress }} />
                      </div>
                      <span className="text-xs text-slate-500">{s.progress}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      s.status === 'active'
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-slate-400'}`} />
                      {s.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <i className="fas fa-inbox text-3xl mb-3" />
            <p className="text-sm">No {activeTab} sessions</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
