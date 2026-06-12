'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const templates = [
  { subject: 'physics', label: 'Physics', icon: 'fa-atom', title: 'Newton\'s Second Law', objective: 'Force = Mass × Acceleration', variants: '2,847', difficulty: 3 },
  { subject: 'biology', label: 'Biology', icon: 'fa-dna', title: 'DNA Replication', objective: 'Describe the process of DNA replication including key enzymes', variants: '1,932', difficulty: 4 },
  { subject: 'mathematics', label: 'Math', icon: 'fa-calculator', title: 'Quadratic Equations', objective: 'Solve quadratic equations using the quadratic formula', variants: '3,421', difficulty: 3 },
  { subject: 'chemistry', label: 'Chemistry', icon: 'fa-flask', title: 'Stoichiometry', objective: 'Calculate mole ratios and product yields', variants: '2,156', difficulty: 4 },
  { subject: 'geography', label: 'Geography', icon: 'fa-globe', title: 'Plate Tectonics', objective: 'Explain plate boundary types and their geological effects', variants: '1,684', difficulty: 3 },
];

export default function TemplatesPage() {
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('all');

  const filtered = templates.filter((t) => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.objective.toLowerCase().includes(search.toLowerCase());
    const matchSubject = subject === 'all' || t.subject === subject;
    return matchSearch && matchSubject;
  });

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Template Management</span>
        <h1 className="text-4xl font-bold mt-2">Concept Template Manager</h1>
        <p className="text-slate-400 mt-2">Create reusable concept templates with dynamic variables. The AI generates unlimited unique question variants from a single template.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-5 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'all', label: 'All', icon: null },
              { key: 'physics', label: 'Physics', icon: 'fa-atom' },
              { key: 'biology', label: 'Biology', icon: 'fa-dna' },
              { key: 'mathematics', label: 'Math', icon: 'fa-calculator' },
              { key: 'chemistry', label: 'Chemistry', icon: 'fa-flask' },
              { key: 'geography', label: 'Geography', icon: 'fa-globe' },
            ].map((s) => (
              <button
                key={s.key}
                onClick={() => setSubject(s.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  subject === s.key ? 'bg-blue-500 text-white' : 'btn-secondary'
                }`}
              >
                {s.icon && <i className={`fas ${s.icon} mr-1.5`} />}{s.label}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-blue-500 min-w-[200px]"
          />
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-6"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-3">
              <i className={`fas ${t.icon}`} /> {t.label}
            </span>
            <h3 className="text-lg font-bold text-white mb-1">{t.title}</h3>
            <p className="text-sm text-slate-400 mb-4 italic">{t.objective}</p>
            <div className="text-xs text-slate-500 mb-2">Template Variables:</div>
            <div className="flex gap-2 flex-wrap mb-4">
              {['Mass', 'Acceleration', 'Scenario', 'Wording'].map((v) => (
                <span key={v} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5">
                  {v}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
              <span>Difficulty:</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((d) => (
                  <div key={d} className={`w-2 h-2 rounded-full ${d <= t.difficulty ? 'bg-blue-400' : 'bg-white/10'}`} />
                ))}
              </div>
              <span className="text-slate-500 text-xs">{t.difficulty <= 3 ? 'Medium' : 'Hard'}</span>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5">
              <span className="security-badge"><span className="dot" /> Active</span>
              <span className="text-xs text-slate-500">{t.variants} variants</span>
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 flex items-center justify-center min-h-[280px] cursor-pointer border-2 border-dashed border-white/10 hover:border-blue-500/30 transition-colors"
        >
          <div className="text-center">
            <div className="text-4xl text-blue-500 mb-4"><i className="fas fa-plus-circle" /></div>
            <h3 className="text-lg font-bold text-slate-300">Create New Template</h3>
            <p className="text-sm text-slate-500 mt-2">Add a new concept template to generate variants</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
