'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const allVariants = [
  { label: 'A', text: '"A car of mass 1200 kg accelerates at 3 m/s². Calculate the net force."', bg: '#3b82f6', mass: 1200, accel: 3, answer: '3,600 N' },
  { label: 'B', text: '"A train of mass 800 kg accelerates at 4 m/s². Determine the force."', bg: '#8b5cf6', mass: 800, accel: 4, answer: '3,200 N' },
  { label: 'C', text: '"A spacecraft module of mass 600 kg accelerates at 5 m/s². Find thrust."', bg: '#10b981', mass: 600, accel: 5, answer: '3,000 N' },
  { label: 'D', text: '"A delivery truck of mass 2000 kg accelerates at 2 m/s². Compute force."', bg: '#f59e0b', mass: 2000, accel: 2, answer: '4,000 N' },
  { label: 'E', text: '"A speedboat of mass 500 kg accelerates at 6 m/s². Calculate thrust."', bg: '#ef4444', mass: 500, accel: 6, answer: '3,000 N' },
  { label: 'F', text: '"An elevator of mass 1500 kg accelerates up at 1.5 m/s². Find tension."', bg: '#06b6d4', mass: 1500, accel: 1.5, answer: '2,250 N' },
];

export default function VariantsPage() {
  const [variants, setVariants] = useState(allVariants.slice(0, 3));

  const generate = () => {
    const pick = [...allVariants].sort(() => Math.random() - 0.5).slice(0, 3);
    setVariants(pick);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Variant Intelligence</span>
        <h1 className="text-4xl font-bold mt-2">Variant Intelligence Engine</h1>
        <p className="text-slate-400 mt-2">Watch the AI generate unique question variants from a single concept template. Every variant tests the same concept with equivalent difficulty.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-2">
              <i className="fas fa-atom" /> Physics
            </span>
            <h3 className="text-xl font-bold text-white">Newton's Second Law of Motion</h3>
            <p className="text-sm text-slate-400 mt-1"><em>Learning Objective: Calculate net force using F = ma</em></p>
          </div>
          <button onClick={generate} className="btn-primary">
            <i className="fas fa-rotate" /> Generate New Variants
          </button>
        </div>
        <div className="flex gap-2 mt-4 flex-wrap">
          {['Mass: Variable', 'Acceleration: Variable', 'Scenario: Variable', 'Wording: Variable'].map((v) => (
            <span key={v} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-slate-400 border border-white/5">{v}</span>
          ))}
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <AnimatePresence mode="popLayout">
          {variants.map((v, i) => (
            <motion.div
              key={v.label}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass-card p-6"
            >
              <div className="inline-flex px-3 py-1 rounded-full text-xs font-bold text-white mb-3" style={{ background: v.bg }}>
                Variant {v.label}
              </div>
              <p className="text-sm text-slate-300 mb-4">{v.text}</p>
              <div className="p-3 rounded-lg bg-white/5 text-sm text-slate-500">
                <strong className="text-slate-300">F</strong> = {v.mass.toLocaleString()} kg × {v.accel} m/s² = <strong className="text-blue-300">{v.answer}</strong>
              </div>
              <div className="mt-4 space-y-1">
                {['Same Concept Tested', 'Same Learning Objective', 'Equivalent Difficulty'].map((t) => (
                  <div key={t} className="text-xs text-green-400 flex items-center gap-1.5">
                    <i className="fas fa-check-circle" /> {t}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* QA Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-10">
        <div className="mb-8">
          <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Quality Assurance</span>
          <h2 className="text-2xl font-bold mt-1">Variant Equivalence Verification</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Same Concept Tested', desc: 'All variants assess Newton\'s Second Law. Core physics principle remains identical.' },
            { title: 'Same Learning Objective', desc: 'Each variant evaluates F = ma calculation ability. Learning outcomes are consistent.' },
            { title: 'Equivalent Difficulty', desc: 'AI-validated difficulty scoring ensures no variant is unfairly harder or easier.' },
          ].map((qa) => (
            <div key={qa.title} className="text-center p-6">
              <div className="text-3xl text-green-400 mb-3"><i className="fas fa-check-circle" /></div>
              <h4 className="text-base font-semibold text-white mb-2">{qa.title}</h4>
              <p className="text-sm text-slate-400">{qa.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
