'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const questionBank: Question[] = [
  { id: 1, question: 'A car of mass 1200 kg accelerates at 3 m/s². What is the net force acting on it?', options: ['3,600 N', '400 N', '1,200 N', '3,000 N'], correctIndex: 0, explanation: 'F = ma = 1200 × 3 = 3,600 N' },
  { id: 2, question: 'A 5 kg object experiences a net force of 20 N. What is its acceleration?', options: ['4 m/s²', '100 m/s²', '0.25 m/s²', '15 m/s²'], correctIndex: 0, explanation: 'a = F/m = 20/5 = 4 m/s²' },
  { id: 3, question: 'A force of 50 N is applied to push a box 8 m across a floor. How much work is done?', options: ['400 J', '58 J', '6.25 J', '42 J'], correctIndex: 0, explanation: 'W = F×d = 50 × 8 = 400 J' },
  { id: 4, question: 'What is the kinetic energy of a 2 kg ball moving at 3 m/s?', options: ['9 J', '6 J', '3 J', '18 J'], correctIndex: 0, explanation: 'KE = ½mv² = 0.5 × 2 × 9 = 9 J' },
  { id: 5, question: 'A spring constant 200 N/m is stretched 0.1 m. What is the elastic potential energy?', options: ['1 J', '2 J', '20 J', '0.5 J'], correctIndex: 0, explanation: 'EPE = ½kx² = 0.5 × 200 × 0.01 = 1 J' },
  { id: 6, question: 'A 60 kg person climbs 5 m up a ladder. What is their gravitational potential energy?', options: ['2,940 J', '300 J', '60 J', '5,880 J'], correctIndex: 0, explanation: 'GPE = mgh = 60 × 9.8 × 5 = 2,940 J' },
  { id: 7, question: 'A 10 kg object at rest is pushed with 30 N over 4 m. What is its final velocity?', options: ['4.9 m/s', '12 m/s', '2.45 m/s', '6 m/s'], correctIndex: 0, explanation: 'Work = Fd = 120 J = ½mv² → v = √(240/10) ≈ 4.9 m/s' },
  { id: 8, question: 'A 1000 W motor runs for 30 seconds. How much energy is transferred?', options: ['30,000 J', '1,030 J', '33.3 J', '970 J'], correctIndex: 0, explanation: 'E = P×t = 1000 × 30 = 30,000 J' },
  { id: 9, question: 'A 0.5 kg ball is dropped from 10 m. What is its speed just before hitting ground?', options: ['14 m/s', '10 m/s', '7 m/s', '20 m/s'], correctIndex: 0, explanation: 'v = √(2gh) = √(2×9.8×10) ≈ 14 m/s' },
  { id: 10, question: 'An 800 kg car moving at 20 m/s brakes to stop. How much work is done by friction?', options: ['160,000 J', '8,000 J', '16,000 J', '80,000 J'], correctIndex: 0, explanation: 'Work = ΔKE = ½×800×20² = 160,000 J' },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ExamPage() {
  const [questions] = useState(() => shuffle(questionBank).slice(0, 5));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  const q = questions[current];

  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [submitted, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) setSubmitted(true);
  }, [timeLeft]);

  const select = useCallback((index: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [current]: index }));
  }, [current, submitted]);

  const goNext = useCallback(() => {
    if (current < questions.length - 1) setCurrent((c) => c + 1);
  }, [current, questions.length]);

  const goPrev = useCallback(() => {
    if (current > 0) setCurrent((c) => c - 1);
  }, [current]);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    setShowResult(true);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (submitted) return;
      if (e.key >= '1' && e.key <= '4') select(parseInt(e.key) - 1);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Enter' && Object.keys(answers).length === questions.length) handleSubmit();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [submitted, select, goNext, goPrev, handleSubmit, answers, questions.length]);

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const answeredCount = Object.keys(answers).length;
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-[1000px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Examination</span>
          <h1 className="text-3xl font-bold mt-1">Physics Assessment</h1>
        </div>
        <div className={`text-2xl font-mono font-bold ${timeLeft < 60 ? 'text-red-400' : 'text-slate-300'}`}>
          <i className="fas fa-clock mr-2" />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => !submitted && setCurrent(i)}
            className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
              i === current
                ? 'bg-blue-500 text-white scale-110'
                : answers[i] !== undefined
                  ? 'bg-blue-500/30 text-blue-300'
                  : 'bg-white/5 text-slate-500'
            }`}
          >
            {i + 1}
          </button>
        ))}
        <div className="text-xs text-slate-500 ml-auto self-center">
          {answeredCount}/{questions.length} answered
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="glass-card p-8 mb-6"
        >
          <div className="text-xs text-slate-500 mb-2">Question {current + 1} of {questions.length}</div>
          <h2 className="text-xl font-bold text-white mb-6">{q.question}</h2>
          <div className="space-y-3">
            {q.options.map((opt, i) => {
              const isSelected = answers[current] === i;
              const isCorrect = q.correctIndex === i;
              const showCorrect = submitted && showResult;
              const isWrongSelected = showCorrect && isSelected && !isCorrect;

              return (
                <button
                  key={i}
                  onClick={() => select(i)}
                  disabled={submitted}
                  className={`w-full text-left p-4 rounded-xl text-sm font-medium transition-all ${
                    showCorrect && isCorrect
                      ? 'bg-green-500/20 border border-green-500/40 text-green-300'
                      : isWrongSelected
                        ? 'bg-red-500/20 border border-red-500/40 text-red-300'
                        : isSelected
                          ? 'bg-blue-500/20 border border-blue-500/40 text-blue-300'
                          : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      showCorrect && isCorrect
                        ? 'bg-green-500 text-white'
                        : isWrongSelected
                          ? 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-white/10 text-slate-400'
                    }`}>
                      {showCorrect && isCorrect ? <i className="fas fa-check" /> : isWrongSelected ? <i className="fas fa-times" /> : String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>
          {submitted && showResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-blue-400 font-semibold mb-1"><i className="fas fa-info-circle mr-1" /> Explanation</div>
              <p className="text-sm text-slate-400">{q.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <button onClick={goPrev} disabled={current === 0} className="btn-secondary disabled:opacity-30">
          <i className="fas fa-arrow-left" /> Previous
        </button>
        {current < questions.length - 1 ? (
          <button onClick={goNext} className="btn-primary">
            Next <i className="fas fa-arrow-right" />
          </button>
        ) : !submitted ? (
          <button
            onClick={handleSubmit}
            disabled={answeredCount < questions.length}
            className="btn-primary disabled:opacity-30"
          >
            <i className="fas fa-check-double" /> Submit Exam
          </button>
        ) : null}
      </div>

      {/* Result */}
      {submitted && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 mt-8 text-center">
          <div className="text-5xl mb-4">
            {correctCount === questions.length ? '🏆' : correctCount >= questions.length * 0.6 ? '✨' : '📚'}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Exam Complete</h2>
          <p className="text-slate-400 mb-4">
            You scored <strong className="text-blue-300">{correctCount}</strong> out of <strong className="text-slate-300">{questions.length}</strong> ({Math.round((correctCount / questions.length) * 100)}%)
          </p>
          <div className="w-full max-w-xs mx-auto h-3 rounded-full bg-white/5 overflow-hidden mb-6">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(correctCount / questions.length) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${correctCount === questions.length ? 'bg-green-400' : correctCount >= questions.length * 0.6 ? 'bg-blue-400' : 'bg-yellow-400'}`}
            />
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={() => { setShowResult(!showResult); setSubmitted(false); setCurrent(0); setAnswers({}); setTimeLeft(600); }} className="btn-primary">
              <i className="fas fa-rotate" /> Retry
            </button>
            <button onClick={() => setShowResult(!showResult)} className="btn-secondary">
              <i className="fas fa-rotate-left" /> {showResult ? 'Hide' : 'Review'} Answers
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
