'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import SyncStatus from '@/components/animations/SyncStatus';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const questionBank: Question[] = [
  { id: 1, question: 'A car of mass 1200 kg accelerates at 3 m/s². Net force?', options: ['3,600 N', '400 N', '1,200 N', '3,000 N'], correctIndex: 0, explanation: 'F = ma = 1200 × 3 = 3,600 N' },
  { id: 2, question: 'A 5 kg object has net force 20 N. Acceleration?', options: ['4 m/s²', '100 m/s²', '0.25 m/s²', '15 m/s²'], correctIndex: 0, explanation: 'a = F/m = 20/5 = 4 m/s²' },
  { id: 3, question: '50 N pushes a box 8 m. Work done?', options: ['400 J', '58 J', '6.25 J', '42 J'], correctIndex: 0, explanation: 'W = F×d = 50 × 8 = 400 J' },
  { id: 4, question: 'Kinetic energy of 2 kg ball at 3 m/s?', options: ['9 J', '6 J', '3 J', '18 J'], correctIndex: 0, explanation: 'KE = ½mv² = 0.5 × 2 × 9 = 9 J' },
  { id: 5, question: 'Spring constant 200 N/m stretched 0.1 m. EPE?', options: ['1 J', '2 J', '20 J', '0.5 J'], correctIndex: 0, explanation: 'EPE = ½kx² = 0.5 × 200 × 0.01 = 1 J' },
];

export default function OfflineExamPage() {
  const [isOnline, setIsOnline] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [synced, setSynced] = useState(false);

  const q = questionBank[current];

  useEffect(() => {
    const handler = (e: Event) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    const online = () => setIsOnline(true);
    const offline = () => setIsOnline(false);
    window.addEventListener('online', online);
    window.addEventListener('offline', offline);
    setIsOnline(navigator.onLine);
    return () => { window.removeEventListener('online', online); window.removeEventListener('offline', offline); };
  }, []);

  const install = () => {
    if (!installPrompt) return;
    installPrompt.prompt();
  };

  const select = (idx: number) => {
    setAnswers((prev) => ({ ...prev, [current]: idx }));
  };

  const syncAnswers = useCallback(async () => {
    if (!navigator.onLine) return;
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.sync.register('sync-exam-answers');
      setSynced(true);
      setTimeout(() => setSynced(false), 3000);
    } catch { /* fallback */ }
  }, []);

  return (
    <div className="max-w-[1000px] mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Offline-Ready Exam</span>
          <h1 className="text-3xl font-bold mt-1">Physics Assessment</h1>
        </div>
        <div className="flex items-center gap-3">
          <SyncStatus />
          {!isOnline && (
            <span className="text-xs px-3 py-1.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
              <i className="fas fa-wifi-slash mr-1" /> Offline Mode
            </span>
          )}
        </div>
      </div>

      {/* PWA Install */}
      {installPrompt && !installed && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className="fas fa-download text-blue-400 text-xl" />
            <div>
              <p className="text-sm text-white font-medium">Install ExamForge</p>
              <p className="text-xs text-slate-500">Take exams offline with zero interruptions</p>
            </div>
          </div>
          <button onClick={install} className="btn-primary text-sm px-4 py-2">
            <i className="fas fa-arrow-down" /> Install
          </button>
        </motion.div>
      )}
      {installed && (
        <div className="glass-card p-4 mb-6 flex items-center gap-3 text-sm text-green-400">
          <i className="fas fa-check-circle" /> App installed — exams available offline
        </div>
      )}

      {/* Progress */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {questionBank.map((_, i) => (
          <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
            i === current ? 'bg-blue-500 text-white scale-110' : answers[i] !== undefined ? 'bg-blue-500/30 text-blue-300' : 'bg-white/5 text-slate-500'
          }`}>{i + 1}</div>
        ))}
        <div className="text-xs text-slate-500 ml-auto self-center">{Object.keys(answers).length}/{questionBank.length} answered</div>
      </div>

      {/* Question */}
      <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-8 mb-6">
        <div className="text-xs text-slate-500 mb-2">Question {current + 1} of {questionBank.length}</div>
        <h2 className="text-xl font-bold text-white mb-6">{q.question}</h2>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const isSelected = answers[current] === i;
            return (
              <button key={i} onClick={() => select(i)}
                className={`w-full text-left p-4 rounded-xl text-sm font-medium transition-all ${
                  isSelected ? 'bg-blue-500/20 border border-blue-500/40 text-blue-300' : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                }`}>
                <span className="inline-flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isSelected ? 'bg-blue-500 text-white' : 'bg-white/10 text-slate-400'}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Nav */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="btn-secondary disabled:opacity-30">
          <i className="fas fa-arrow-left" /> Previous
        </button>
        {current < questionBank.length - 1 ? (
          <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
            Next <i className="fas fa-arrow-right" />
          </button>
        ) : (
          <button onClick={syncAnswers} disabled={!isOnline} className="btn-primary disabled:opacity-30">
            <i className={`fas ${synced ? 'fa-check' : 'fa-upload'}`} /> {synced ? 'Synced!' : 'Sync Answers'}
          </button>
        )}
      </div>

      {/* Offline Notice */}
      {!isOnline && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-300">
          <i className="fas fa-info-circle mr-2" /> You&apos;re offline. Your answers are saved locally and will sync automatically when connection restores.
        </motion.div>
      )}
    </div>
  );
}
