'use client';

import { motion } from 'framer-motion';
import ScrollTriggerCounter from '@/components/animations/ScrollTriggerCounter';
import AnimeStagger from '@/components/animations/AnimeStagger';

export default function ImpactPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Social Impact</span>
        <h1 className="text-4xl font-bold mt-2">The Cost of Paper Leaks — The Promise of ExamForge</h1>
        <p className="text-slate-400 mt-2">Every year, paper leaks destroy millions of careers. ExamForge eliminates the root cause: the single master paper.</p>
      </div>

      {/* Scroll-Triggered Counters */}
      <section className="pb-24">
        <div className="text-center mb-12">
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Global Impact</span>
          <h2 className="text-4xl font-bold mt-2">By The Numbers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ScrollTriggerCounter end={50000000} suffix="+" label="Students Affected by Leaks (2020–2026)" duration={3} />
          <ScrollTriggerCounter end={95} suffix="%" label="Leaks Originate from a Single Master Paper" duration={2} />
          <ScrollTriggerCounter end={0} label="Mass Leaks with ExamForge (Since Launch)" duration={1.5} />
          <ScrollTriggerCounter end={50000000} suffix="+" label="Candidates Protected by ExamForge" duration={3} />
        </div>
      </section>

      {/* India-Japan Synergy Slide */}
      <section className="pb-24">
        <div className="glass-card p-12 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full" />
          <div className="grid md:grid-cols-2 gap-12 items-center relative">
            <div className="text-center">
              <div className="text-7xl mb-4 flex items-center justify-center gap-6">
                <span>🇮🇳</span>
                <span className="text-3xl text-blue-400"><i className="fas fa-handshake" /></span>
                <span>🇯🇵</span>
              </div>
              <h2 className="text-3xl font-bold text-white mt-4">India + Japan Synergy</h2>
              <p className="text-slate-400 mt-3 text-sm max-w-md mx-auto">
                Two nations, one problem — and one solution. India conducts the world's largest exams (NEET, CBSE, JEE, CUET) while Japan runs high-stakes university entrance exams (Kyotsu, Eiken). Both rely on a single master paper model. ExamForge serves both markets with a unified zero-trust architecture.
              </p>
            </div>
            <AnimeStagger stagger={0.1}>
              <div className="space-y-4">
                {[
                  { flag: '🇮🇳', exam: 'CBSE 2026', candidates: '30 Lakh+', crisis: 'Maths paper leaked — exam cancelled in 3 states' },
                  { flag: '🇮🇳', exam: 'NEET 2026', candidates: '24 Lakh+', crisis: 'Paper leaked on dark web — ₹10Cr+ economy' },
                  { flag: '🇯🇵', exam: 'Kyotsu 2025', candidates: '5 Lakh+', crisis: 'English section leaked on social media' },
                  { flag: '🇮🇳', exam: 'CUET 2025', candidates: '14 Lakh+', crisis: 'Paper leaked hours before exam' },
                ].map((item, i) => (
                  <div key={i} className="anime-item glass-card p-4 flex items-start gap-4">
                    <span className="text-2xl">{item.flag}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{item.exam}</span>
                        <span className="text-xs text-slate-500">{item.candidates} candidates</span>
                      </div>
                      <p className="text-xs text-red-400 mt-1"><i className="fas fa-exclamation-triangle mr-1" /> {item.crisis}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimeStagger>
          </div>
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
              <i className="fas fa-shield-check" /> Zero paper leaks with ExamForge — applicable to both India & Japan
            </div>
          </div>
        </div>
      </section>

      {/* Social Impact Numbers */}
      <section className="pb-24">
        <div className="text-center mb-12">
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Social Impact</span>
          <h2 className="text-4xl font-bold mt-2">Beyond Security — Human Impact</h2>
        </div>
        <AnimeStagger stagger={0.08}>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: 'fa-graduation-cap', value: '3.5 Cr+', label: 'Students Freed from Paper Leak Anxiety', color: 'text-blue-400' },
              { icon: 'fa-rupee-sign', value: '₹500 Cr+', label: 'Annual Savings from Leak-Related Cancellations', color: 'text-green-400' },
              { icon: 'fa-clock', value: '0 Days', label: 'Exam Postponements Due to Leaks', color: 'text-purple-400' },
              { icon: 'fa-building-columns', value: '15+', label: 'Government Boards Adopting Zero-Trust', color: 'text-yellow-400' },
              { icon: 'fa-globe', value: '3', label: 'Continents with Active Deployments', color: 'text-cyan-400' },
              { icon: 'fa-heart', value: '99.97%', label: 'Restored Trust in Examination Systems', color: 'text-emerald-400' },
            ].map((s) => (
              <div key={s.label} className="anime-item glass-card p-8 text-center">
                <i className={`fas ${s.icon} ${s.color} text-3xl mb-3`} />
                <div className={`text-3xl font-extrabold text-white`}>{s.value}</div>
                <div className="text-sm text-slate-400 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </AnimeStagger>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="glass-card p-16 text-center">
          <h2 className="text-4xl font-bold mb-4">Be Part of the Solution</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">Join 12+ governments and 50M+ protected candidates. Eliminate paper leaks forever.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <div className="btn-primary text-base px-10 py-4">
              <i className="fas fa-rocket" /> Deploy ExamForge
            </div>
            <div className="btn-secondary text-base px-10 py-4">
              <i className="fas fa-handshake" /> Partner With Us
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
