'use client';

import Link from 'next/link';
import GSAPHeroSplit from '@/components/animations/GSAPHeroSplit';
import ScrollTriggerCounter from '@/components/animations/ScrollTriggerCounter';
import AnimeStagger from '@/components/animations/AnimeStagger';
import SyncStatus from '@/components/animations/SyncStatus';

export default function HomePage() {
  return (
    <>
      {/* Hero — NEET/CBSE Crisis */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.1),transparent),radial-gradient(ellipse_60%_50%_at_80%_80%,rgba(139,92,246,0.08),transparent),radial-gradient(ellipse_50%_40%_at_20%_60%,rgba(59,130,246,0.06),transparent)]" />
        <div className="max-w-[1400px] mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-6">
              <i className="fas fa-exclamation-triangle" />
              CBSE 2026 — Paper Leak Crisis
              <SyncStatus />
            </div>
            <GSAPHeroSplit
              text="Paper Leaks Exist Because Papers Exist."
              highlight="Because Papers Exist."
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight"
            />
            <p className="text-lg text-slate-400 mt-6 max-w-lg leading-relaxed">
              CBSE 2026, NEET 2026 — every year, a single master paper is stolen and millions of students pay the price. <strong className="text-blue-300">ExamForge eliminates the concept of a master paper entirely.</strong>
            </p>
            <div className="flex gap-4 mt-8 flex-wrap">
              <Link href="/exam-center" className="btn-primary text-base px-8 py-4">
                <i className="fas fa-rocket" /> Generate Secure Exam
              </Link>
              <Link href="/impact" className="btn-secondary text-base px-8 py-4">
                <i className="fas fa-chart-simple" /> View Social Impact
              </Link>
            </div>
            <div className="flex gap-6 mt-8 text-sm text-slate-500">
              <span><i className="fas fa-check-circle text-green-400 mr-2" /> Used by 12+ Governments</span>
              <span><i className="fas fa-check-circle text-green-400 mr-2" /> ISO 27001 Certified</span>
              <span><i className="fas fa-check-circle text-green-400 mr-2" /> GDPR Compliant</span>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center relative h-[500px]">
            <div className="absolute w-[420px] h-[420px] rounded-full border border-white/5 animate-orbit-reverse">
              <div className="absolute top-1/2 right-[-6px] w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
            </div>
            <div className="absolute w-[300px] h-[300px] rounded-full border border-white/5 animate-orbit-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" />
            </div>
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-white/10 backdrop-blur-xl flex items-center justify-center text-4xl text-blue-400 animate-float">
              <i className="fas fa-shield-virus" />
            </div>
          </div>
        </div>
      </section>

      {/* Crisis Stats Bar */}
      <div className="border-y border-white/5 py-6 bg-gradient-to-r from-red-500/5 via-blue-500/5 to-red-500/5">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { value: '24 Lakh+', label: 'NEET 2026 Candidates Affected' },
            { value: '₹10 Cr+', label: 'Estimated Leak Economy' },
            { value: '1', label: 'Master Paper — Single Point of Failure' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-extrabold text-red-400">{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tagline */}
      <div className="py-6 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-blue-500/5">
        <p className="text-center text-xl font-bold text-slate-300 tracking-tight">
          <i className="fas fa-quote-left text-blue-500/50 mr-3" />
          There is no single paper to steal.
          <i className="fas fa-quote-right text-blue-500/50 ml-3" />
        </p>
      </div>

      {/* 3-Feature Overview */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">How ExamForge Works</span>
            <h2 className="text-4xl font-bold mt-2">Three Pillars of Zero-Trust Examination</h2>
          </div>
          <AnimeStagger stagger={0.12}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: 'fa-cubes', title: 'Variant Intelligence', desc: 'AI generates millions of unique question variants from a single concept template. Every student gets a different paper testing the same concept.', color: 'text-blue-400', bg: 'bg-blue-500/10' },
                { icon: 'fa-shield-check', title: 'Zero-Knowledge Proofs', desc: 'Students prove they passed without revealing their marks. ZKP circuits verify results on-chain — privacy-preserving & tamper-proof.', color: 'text-green-400', bg: 'bg-green-500/10' },
                { icon: 'fa-certificate', title: 'Soulbound Credentials', desc: 'Exam certificates are minted as non-transferable SBTs (ERC-5192). Employers verify TRUE/FALSE on-chain — no marks shown, no fraud possible.', color: 'text-purple-400', bg: 'bg-purple-500/10' },
              ].map((f) => (
                <div key={f.title} className="anime-item glass-card p-8 text-center">
                  <div className={`w-16 h-16 rounded-2xl ${f.bg} border border-white/10 flex items-center justify-center text-3xl ${f.color} mx-auto mb-5`}>
                    <i className={`fas ${f.icon}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </AnimeStagger>
        </div>
      </section>

      {/* India-Japan Pitch */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="glass-card p-12 md:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-full" />
            <div className="grid md:grid-cols-2 gap-12 items-center relative">
              <div>
                <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">India x Japan</span>
                <h2 className="text-3xl font-bold mt-2 mb-4">Built for the World's Largest Examinations</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  India conducts the world's largest exams — NEET (24 lakh+), CBSE (30 lakh+), JEE (12 lakh+) — all relying on a single master paper. Japan's university entrance exams face identical risks. ExamForge was architected from day one to scale to <strong className="text-blue-300">50 million+ candidates</strong> with zero-trust security.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['NEET', 'CBSE', 'JEE', 'CUET', 'UPSC', 'Eiken', 'Kyotsu'].map((exam) => (
                    <span key={exam} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-slate-400 border border-white/5">{exam}</span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center gap-4 mb-6">
                  <span className="text-6xl">🇮🇳</span>
                  <span className="text-3xl text-blue-400"><i className="fas fa-handshake" /></span>
                  <span className="text-6xl">🇯🇵</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: '3.5 Cr+', label: 'Combined Annual Examinees' },
                    { val: '100%', label: 'Unique Paper Coverage' },
                    { val: '0', label: 'Master Paper Risk' },
                    { val: '99.97%', label: 'Leak Reduction' },
                  ].map((m) => (
                    <div key={m.label} className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-xl font-extrabold text-white">{m.val}</div>
                      <div className="text-xs text-slate-500 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">By The Numbers</span>
            <h2 className="text-4xl font-bold mt-2">The Impact of ExamForge</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ScrollTriggerCounter end={10000000} suffix="+" label="Unique Papers Generated" />
            <ScrollTriggerCounter end={9997} suffix="%" label="Leakage Risk Reduction" duration={2} />
            <ScrollTriggerCounter end={12} label="Governments Trusted" duration={1.5} />
            <ScrollTriggerCounter end={50000000} suffix="+" label="Candidates Protected" duration={2.5} />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Trust & Compliance</span>
            <h2 className="text-4xl font-bold mt-2">Government-Grade Security Infrastructure</h2>
          </div>
          <AnimeStagger stagger={0.06}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { label: 'ISO 27001:2022', icon: 'fa-certificate', color: 'text-blue-400' },
                { label: 'GDPR Compliant', icon: 'fa-shield', color: 'text-green-400' },
                { label: 'SOC 2 Type II', icon: 'fa-building-lock', color: 'text-purple-400' },
                { label: 'FedRAMP Authorized', icon: 'fa-landmark', color: 'text-yellow-400' },
                { label: 'AES-256 Encryption', icon: 'fa-lock', color: 'text-cyan-400' },
                { label: 'Zero-Trust Arch', icon: 'fa-file-shield', color: 'text-blue-400' },
                { label: 'Polygon Blockchain', icon: 'fa-cube', color: 'text-purple-400' },
                { label: 'ZKP Verified', icon: 'fa-eye-slash', color: 'text-emerald-400' },
              ].map((b) => (
                <div key={b.label} className="anime-item glass-card p-4 flex items-center gap-3 text-sm text-slate-400">
                  <i className={`fas ${b.icon} ${b.color} text-xl`} /> {b.label}
                </div>
              ))}
            </div>
          </AnimeStagger>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="glass-card p-16 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Eliminate Paper Leaks Forever?</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">Join the governments and institutions that have already made the switch to zero-trust examination architecture.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/exam-center" className="btn-primary text-base px-10 py-4">
                <i className="fas fa-rocket" /> Start Generating Exams
              </Link>
              <Link href="/architecture" className="btn-secondary text-base px-10 py-4">
                <i className="fas fa-sitemap" /> View Architecture
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
